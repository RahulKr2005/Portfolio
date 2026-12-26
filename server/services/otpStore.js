import crypto from "node:crypto";
import { config } from "../config/env.js";
import { normalizeEmail } from "../utils/sanitize.js";

/**
 * Creates an in-memory OTP and signed verification-token store.
 * Supports dependency injection for clock (`now`) in tests.
 */
export function createOtpStore(options = {}) {
  const ttlMs = options.ttlMs ?? config.otpTtlMs;
  const cooldownMs = options.cooldownMs ?? config.otpCooldownMs;
  const maxAttempts = options.maxAttempts ?? config.otpMaxAttempts;
  const tokenTtlMs = options.tokenTtlMs ?? config.verificationTokenTtlMs;
  const secret = options.secret ?? config.otpSecret;
  const now = options.now ?? (() => Date.now());

  if (!secret) {
    throw new Error("OTP_SECRET must be set in production.");
  }

  const otpRecords = new Map();
  const consumedTokens = new Map();

  function hashOtp(email, otp) {
    return crypto
      .createHmac("sha256", secret)
      .update(`${email}:${otp}`)
      .digest();
  }

  function signPayload(payload) {
    const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
    const sig = crypto
      .createHmac("sha256", secret)
      .update(encoded)
      .digest("base64url");
    return `${encoded}.${sig}`;
  }

  function verifySignedToken(token) {
    if (typeof token !== "string" || !token.includes(".")) return null;
    const [encoded, sig] = token.split(".");
    if (!encoded || !sig) return null;

    const expectedSig = crypto
      .createHmac("sha256", secret)
      .update(encoded)
      .digest("base64url");

    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

    try {
      return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    } catch {
      return null;
    }
  }

  function cleanupExpired(currentTime) {
    for (const [key, rec] of otpRecords.entries()) {
      if (rec.expiresAt <= currentTime && rec.resendAvailableAt <= currentTime) {
        otpRecords.delete(key);
      }
    }
    for (const [jti, exp] of consumedTokens.entries()) {
      if (exp <= currentTime) {
        consumedTokens.delete(jti);
      }
    }
  }

  function issueOtp(rawEmail) {
    const email = normalizeEmail(rawEmail);
    const currentTime = now();
    cleanupExpired(currentTime);

    const existing = otpRecords.get(email);
    if (existing && existing.resendAvailableAt > currentTime) {
      const retryAfterSeconds = Math.ceil((existing.resendAvailableAt - currentTime) / 1000);
      return {
        ok: false,
        statusCode: 429,
        reason: `Please wait ${retryAfterSeconds}s before requesting another OTP.`,
        retryAfterSeconds,
      };
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const otpHash = hashOtp(email, otp);
    const expiresAt = currentTime + ttlMs;

    otpRecords.set(email, {
      otpHash,
      expiresAt,
      resendAvailableAt: currentTime + cooldownMs,
      attempts: 0,
    });

    const challengeToken = signPayload({
      type: "otp-challenge",
      email,
      otpHash: otpHash.toString("hex"),
      expiresAt,
    });

    return {
      ok: true,
      email,
      otp,
      challengeToken,
      expiresInSeconds: Math.floor(ttlMs / 1000),
      cooldownSeconds: Math.floor(cooldownMs / 1000),
    };
  }

  function verifyOtp(rawEmail, rawOtp, challengeToken) {
    const email = normalizeEmail(rawEmail);
    const otp = typeof rawOtp === "string" ? rawOtp.trim() : "";
    const currentTime = now();

    if (!/^\d{6}$/.test(otp)) {
      return {
        ok: false,
        statusCode: 400,
        reason: "Please enter a valid 6-digit OTP.",
      };
    }

    const record = otpRecords.get(email);
    if (!record) {
      // Stateless fallback for serverless environments (e.g., Netlify Functions)
      const challenge = verifySignedToken(challengeToken);
      if (
        challenge &&
        challenge.type === "otp-challenge" &&
        challenge.email === email &&
        typeof challenge.otpHash === "string" &&
        typeof challenge.expiresAt === "number"
      ) {
        if (challenge.expiresAt <= currentTime) {
          return {
            ok: false,
            statusCode: 400,
            reason: "OTP expired. Please request a new OTP.",
          };
        }

        const candidateHash = hashOtp(email, otp);
        const expectedHash = Buffer.from(challenge.otpHash, "hex");
        const matches =
          candidateHash.length === expectedHash.length &&
          crypto.timingSafeEqual(candidateHash, expectedHash);

        if (!matches) {
          return {
            ok: false,
            statusCode: 400,
            reason: "Invalid OTP. Please check the code and try again.",
          };
        }

        const jti = crypto.randomUUID();
        const exp = currentTime + tokenTtlMs;
        const verificationToken = signPayload({
          email,
          jti,
          verifiedAt: currentTime,
          exp,
        });

        return { ok: true, email, verificationToken };
      }

      return {
        ok: false,
        statusCode: 400,
        reason: "No active OTP found for this email. Please request a new OTP.",
      };
    }

    if (record.expiresAt <= currentTime) {
      otpRecords.delete(email);
      return {
        ok: false,
        statusCode: 400,
        reason: "OTP expired. Please request a new OTP.",
      };
    }

    if (record.attempts >= maxAttempts) {
      otpRecords.delete(email);
      return {
        ok: false,
        statusCode: 429,
        reason: "Too many failed OTP attempts. Please request a new OTP.",
      };
    }

    const candidateHash = hashOtp(email, otp);
    const matches =
      candidateHash.length === record.otpHash.length &&
      crypto.timingSafeEqual(candidateHash, record.otpHash);

    if (!matches) {
      record.attempts += 1;
      const remaining = maxAttempts - record.attempts;
      if (remaining <= 0) {
        otpRecords.delete(email);
        return {
          ok: false,
          statusCode: 429,
          reason: "Too many failed OTP attempts. Please request a new OTP.",
        };
      }
      return {
        ok: false,
        statusCode: 400,
        reason: `Invalid OTP. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`,
      };
    }

    // Consume OTP on success
    otpRecords.delete(email);

    const jti = crypto.randomUUID();
    const exp = currentTime + tokenTtlMs;
    const verificationToken = signPayload({
      email,
      jti,
      verifiedAt: currentTime,
      exp,
    });

    return {
      ok: true,
      email,
      verificationToken,
    };
  }

  function consumeVerificationToken(token, rawEmail) {
    const email = normalizeEmail(rawEmail);
    const currentTime = now();
    const payload = verifySignedToken(token);

    if (!payload || !payload.email || !payload.jti || !payload.exp) {
      return {
        ok: false,
        statusCode: 403,
        reason: "Email verification required. Please verify your email with OTP first.",
      };
    }

    if (payload.email !== email) {
      return {
        ok: false,
        statusCode: 403,
        reason: "Email does not match the verified email address. Please verify again.",
      };
    }

    if (payload.exp <= currentTime) {
      return {
        ok: false,
        statusCode: 403,
        reason: "Email verification expired. Please verify your email with a new OTP.",
      };
    }

    if (consumedTokens.has(payload.jti)) {
      return {
        ok: false,
        statusCode: 403,
        reason: "Verification token already used. Please verify your email again.",
      };
    }

    consumedTokens.set(payload.jti, payload.exp);
    return { ok: true, email };
  }

  return {
    issueOtp,
    verifyOtp,
    consumeVerificationToken,
  };
}
