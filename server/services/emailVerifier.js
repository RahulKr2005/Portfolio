import dns from "node:dns/promises";
import { config } from "../config/env.js";
import { normalizeEmail } from "../utils/sanitize.js";

const EMAIL_SYNTAX_RE =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

// Curated set of common disposable / temporary email domains
const DISPOSABLE_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "20minutemail.com",
  "burnermail.io",
  "dispostable.com",
  "dropmail.me",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.info",
  "guerrillamail.net",
  "guerrillamail.org",
  "harakirimail.com",
  "inboxkitten.com",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailinator.net",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "mytemp.email",
  "sharklasers.com",
  "spamgourmet.com",
  "temp-mail.io",
  "temp-mail.org",
  "tempail.com",
  "tempmail.com",
  "tempmail.net",
  "tempmailo.com",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.net",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
]);

const BLOCKED_PLACEHOLDER_DOMAINS = new Set([
  "example.com",
  "example.net",
  "example.org",
  "invalid",
  "localhost",
  "test.com",
]);

/**
 * Checks basic email syntax and structural validity.
 */
export function isValidEmailSyntax(email) {
  const normalized = normalizeEmail(email);
  if (!normalized || normalized.length > 254) return false;
  if (!EMAIL_SYNTAX_RE.test(normalized)) return false;

  const [localPart, domain] = normalized.split("@");
  if (!localPart || !domain || localPart.length > 64 || domain.length > 253) {
    return false;
  }
  if (localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) {
    return false;
  }
  if (domain.includes("..")) return false;

  return true;
}

function detectProvider() {
  if (config.emailVerificationProvider) return config.emailVerificationProvider;
  if (process.env.ABSTRACT_EMAIL_API_KEY) return "abstract";
  if (process.env.ZEROBOUNCE_API_KEY) return "zerobounce";
  if (process.env.KICKBOX_API_KEY) return "kickbox";
  return "";
}

async function verifyWithExternalApi(email, fetchFn = fetch) {
  const apiKey = config.emailVerificationApiKey;
  if (!apiKey) {
    if (config.requireExternalEmailApi) {
      return {
        valid: false,
        reason: "Email verification service is not configured on the server.",
        statusCode: 503,
      };
    }
    return { valid: true, skipped: true };
  }

  const provider = detectProvider();

  try {
    if (provider === "zerobounce") {
      const url = new URL("https://api.zerobounce.net/v2/validate");
      url.searchParams.set("api_key", apiKey);
      url.searchParams.set("email", email);

      const res = await fetchFn(url.toString(), { method: "GET" });
      if (!res.ok) {
        return { valid: false, reason: "Email verification service unavailable.", statusCode: 502 };
      }
      const data = await res.json();
      const status = String(data.status || "").toLowerCase();
      if (["invalid", "spamtrap", "abuse", "do_not_mail"].includes(status)) {
        return {
          valid: false,
          reason: "Invalid email address. Please provide a real, deliverable email.",
          statusCode: 400,
        };
      }
      return { valid: true, provider: "zerobounce", details: { status } };
    }

    if (provider === "kickbox") {
      const url = new URL("https://api.kickbox.com/v2/verify");
      url.searchParams.set("email", email);
      url.searchParams.set("apikey", apiKey);

      const res = await fetchFn(url.toString(), { method: "GET" });
      if (!res.ok) {
        return { valid: false, reason: "Email verification service unavailable.", statusCode: 502 };
      }
      const data = await res.json();
      if (data.result === "undeliverable" || data.disposable === true) {
        return {
          valid: false,
          reason: "Invalid or disposable email address. Please use a deliverable email.",
          statusCode: 400,
        };
      }
      return { valid: true, provider: "kickbox", details: { result: data.result } };
    }

    // Default: Abstract Email Validation API
    const url = new URL("https://emailvalidation.abstractapi.com/v1/");
    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("email", email);

    const res = await fetchFn(url.toString(), { method: "GET" });
    if (!res.ok) {
      return { valid: false, reason: "Email verification service unavailable.", statusCode: 502 };
    }
    const data = await res.json();

    if (
      data.deliverability === "UNDELIVERABLE" ||
      data.is_valid_format?.value === false ||
      data.is_disposable_email?.value === true ||
      data.is_mx_found?.value === false ||
      data.is_smtp_valid?.value === false
    ) {
      return {
        valid: false,
        reason: "Invalid or undeliverable email address. Please use a valid personal or work email.",
        statusCode: 400,
      };
    }

    return {
      valid: true,
      provider: "abstract",
      details: { deliverability: data.deliverability },
    };
  } catch {
    return {
      valid: false,
      reason: "Could not verify email address right now. Please try again shortly.",
      statusCode: 502,
    };
  }
}

/**
 * Performs multi-layer email verification:
 * 1. Strict syntax check
 * 2. Disposable & placeholder domain rejection
 * 3. DNS MX record verification (can the domain receive mail?)
 * 4. Trusted external email verification API (AbstractAPI / ZeroBounce / Kickbox) when configured
 */
export async function verifyEmailDeliverability(email, deps = {}) {
  const resolveMx = deps.resolveMx || ((domain) => dns.resolveMx(domain));
  const fetchFn = deps.fetchFn || fetch;

  const normalized = normalizeEmail(email);
  if (!isValidEmailSyntax(normalized)) {
    return { valid: false, reason: "Invalid email address.", statusCode: 400 };
  }

  const domain = normalized.split("@")[1];
  if (BLOCKED_PLACEHOLDER_DOMAINS.has(domain) || DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      reason: "Disposable or placeholder email addresses are not allowed.",
      statusCode: 400,
    };
  }

  // DNS MX record lookup to confirm the domain can receive email
  try {
    const mxRecords = await resolveMx(domain);
    if (!Array.isArray(mxRecords) || mxRecords.length === 0) {
      return {
        valid: false,
        reason: "Invalid email address. Domain cannot receive emails.",
        statusCode: 400,
      };
    }
  } catch {
    return {
      valid: false,
      reason: "Invalid email address. Email domain does not exist or has no mail server.",
      statusCode: 400,
    };
  }

  // External verification API check (Abstract, ZeroBounce, Kickbox)
  const externalResult = await verifyWithExternalApi(normalized, fetchFn);
  if (!externalResult.valid) {
    return externalResult;
  }

  return {
    valid: true,
    email: normalized,
    provider: externalResult.provider || "dns-mx",
  };
}
