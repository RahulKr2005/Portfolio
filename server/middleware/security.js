import { rateLimit } from "express-rate-limit";
import { config } from "../config/env.js";

export const sendOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many OTP requests from this IP. Please try again in 15 minutes.",
  },
});

export const verifyOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many verification attempts from this IP. Please try again later.",
  },
});

export const sendMessageLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many messages sent from this IP. Please try again later.",
  },
});

/**
 * Verifies Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured.
 */
export async function verifyTurnstileToken(token, remoteIp, fetchFn = fetch) {
  if (!config.turnstileSecretKey) {
    return { valid: true, skipped: true };
  }

  if (typeof token !== "string" || !token.trim()) {
    return {
      valid: false,
      statusCode: 400,
      reason: "Please complete the security verification check.",
    };
  }

  try {
    const body = new URLSearchParams({
      secret: config.turnstileSecretKey,
      response: token.trim(),
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    });

    const res = await fetchFn("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    if (!res.ok) {
      return {
        valid: false,
        statusCode: 502,
        reason: "Security verification service unavailable.",
      };
    }

    const data = await res.json();
    if (!data.success) {
      return {
        valid: false,
        statusCode: 400,
        reason: "Security verification failed. Please try again.",
      };
    }

    return { valid: true };
  } catch {
    return {
      valid: false,
      statusCode: 502,
      reason: "Could not verify security challenge.",
    };
  }
}
