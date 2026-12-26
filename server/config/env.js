import dotenv from "dotenv";

dotenv.config();

const parseIntEnv = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const config = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseIntEnv(process.env.PORT, 5000),
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  recipientEmail: process.env.CONTACT_RECIPIENT_EMAIL || "r26056824@gmail.com",
  otpSecret:
    process.env.OTP_SECRET ||
    (process.env.NODE_ENV === "production"
      ? ""
      : "dev-only-change-this-otp-secret-in-production"),
  otpTtlMs: parseIntEnv(process.env.OTP_TTL_SECONDS, 300) * 1000, // 5 minutes
  otpCooldownMs: parseIntEnv(process.env.OTP_COOLDOWN_SECONDS, 60) * 1000, // 60 seconds
  otpMaxAttempts: parseIntEnv(process.env.OTP_MAX_ATTEMPTS, 5),
  verificationTokenTtlMs:
    parseIntEnv(process.env.VERIFICATION_TOKEN_TTL_SECONDS, 900) * 1000, // 15 minutes

  // Email Delivery (supports Resend, SendGrid, or Nodemailer SMTP)
  emailProvider: (process.env.EMAIL_PROVIDER || "").toLowerCase(),
  emailFrom: process.env.EMAIL_FROM || process.env.SMTP_USER || "no-reply@example.com",
  emailFromName: process.env.EMAIL_FROM_NAME || "Rahul Kumar Portfolio",
  resendApiKey: process.env.RESEND_API_KEY || "",
  sendgridApiKey: process.env.SENDGRID_API_KEY || "",
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: parseIntEnv(process.env.SMTP_PORT, 587),
    secure: process.env.SMTP_SECURE === "true",
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },

  // Email Verification API (AbstractAPI, ZeroBounce, or Kickbox)
  emailVerificationProvider: (process.env.EMAIL_VERIFICATION_PROVIDER || "").toLowerCase(),
  emailVerificationApiKey:
    process.env.EMAIL_VERIFICATION_API_KEY ||
    process.env.ABSTRACT_EMAIL_API_KEY ||
    process.env.ZEROBOUNCE_API_KEY ||
    process.env.KICKBOX_API_KEY ||
    "",
  requireExternalEmailApi: process.env.REQUIRE_EXTERNAL_EMAIL_API === "true",

  // Optional Cloudflare Turnstile
  turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY || "",
};
