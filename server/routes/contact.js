import express from "express";
import { verifyEmailDeliverability } from "../services/emailVerifier.js";
import { createOtpStore } from "../services/otpStore.js";
import { sendOtpEmail, sendContactMessageEmail } from "../services/mailer.js";
import {
  sendOtpLimiter,
  verifyOtpLimiter,
  sendMessageLimiter,
  verifyTurnstileToken,
} from "../middleware/security.js";
import { normalizeEmail, validateContactPayload } from "../utils/sanitize.js";

export function createContactRouter(deps = {}) {
  const router = express.Router();

  const otpStore = deps.otpStore || createOtpStore();
  const verifyEmail = deps.verifyEmailDeliverability || verifyEmailDeliverability;
  const sendOtp = deps.sendOtpEmail || sendOtpEmail;
  const sendMessage = deps.sendContactMessageEmail || sendContactMessageEmail;
  const verifyTurnstile = deps.verifyTurnstileToken || verifyTurnstileToken;
  const disableRateLimit = deps.disableRateLimit === true;

  const noopLimiter = (_req, _res, next) => next();

  router.post(
    "/send-otp",
    disableRateLimit ? noopLimiter : sendOtpLimiter,
    async (req, res) => {
      try {
        const { email, turnstileToken, website } = req.body || {};

        // Honeypot check
        if (typeof website === "string" && website.trim() !== "") {
          return res.status(400).json({
            success: false,
            message: "Invalid submission.",
          });
        }

        const normalizedEmail = normalizeEmail(email);
        if (!normalizedEmail) {
          return res.status(400).json({
            success: false,
            message: "Invalid email address.",
          });
        }

        const turnstileCheck = await verifyTurnstile(turnstileToken, req.ip);
        if (!turnstileCheck.valid) {
          return res.status(turnstileCheck.statusCode || 400).json({
            success: false,
            message: turnstileCheck.reason,
          });
        }

        const emailCheck = await verifyEmail(normalizedEmail);
        if (!emailCheck.valid) {
          return res.status(emailCheck.statusCode || 400).json({
            success: false,
            message: emailCheck.reason || "Invalid email address.",
          });
        }

        const issued = otpStore.issueOtp(normalizedEmail);
        if (!issued.ok) {
          return res.status(issued.statusCode || 429).json({
            success: false,
            message: issued.reason,
            retryAfterSeconds: issued.retryAfterSeconds,
          });
        }

        await sendOtp(normalizedEmail, issued.otp);

        return res.status(200).json({
          success: true,
          message: "OTP sent successfully.",
          expiresInSeconds: issued.expiresInSeconds,
          cooldownSeconds: issued.cooldownSeconds,
          challengeToken: issued.challengeToken,
        });
      } catch (err) {
        console.error("Error in /api/contact/send-otp:", err.message);
        return res.status(500).json({
          success: false,
          message: "Something went wrong while sending OTP. Please try again later.",
        });
      }
    }
  );

  router.post(
    "/verify-otp",
    disableRateLimit ? noopLimiter : verifyOtpLimiter,
    (req, res) => {
      try {
        const { email, otp, challengeToken } = req.body || {};
        const normalizedEmail = normalizeEmail(email);

        if (!normalizedEmail) {
          return res.status(400).json({
            success: false,
            message: "Invalid email address.",
          });
        }

        const result = otpStore.verifyOtp(normalizedEmail, otp, challengeToken);
        if (!result.ok) {
          return res.status(result.statusCode || 400).json({
            success: false,
            message: result.reason,
          });
        }

        return res.status(200).json({
          success: true,
          message: "OTP verified successfully.",
          verificationToken: result.verificationToken,
        });
      } catch (err) {
        console.error("Error in /api/contact/verify-otp:", err.message);
        return res.status(500).json({
          success: false,
          message: "Something went wrong while verifying OTP.",
        });
      }
    }
  );

  router.post(
    "/send-message",
    disableRateLimit ? noopLimiter : sendMessageLimiter,
    async (req, res) => {
      try {
        const {
          name,
          email,
          subject,
          message,
          verificationToken,
          turnstileToken,
          website,
        } = req.body || {};

        // Honeypot check
        if (typeof website === "string" && website.trim() !== "") {
          return res.status(400).json({
            success: false,
            message: "Invalid submission.",
          });
        }

        const turnstileCheck = await verifyTurnstile(turnstileToken, req.ip);
        if (!turnstileCheck.valid) {
          return res.status(turnstileCheck.statusCode || 400).json({
            success: false,
            message: turnstileCheck.reason,
          });
        }

        const validation = validateContactPayload({ name, email, subject, message });
        if (!validation.valid) {
          const firstError = Object.values(validation.errors)[0];
          return res.status(400).json({
            success: false,
            message: firstError || "Please fill in all required fields correctly.",
            errors: validation.errors,
          });
        }

        const tokenCheck = otpStore.consumeVerificationToken(
          verificationToken,
          validation.sanitized.email
        );
        if (!tokenCheck.ok) {
          return res.status(tokenCheck.statusCode || 403).json({
            success: false,
            message: tokenCheck.reason || "Email verification required.",
          });
        }

        await sendMessage(validation.sanitized);

        return res.status(200).json({
          success: true,
          message: "Message sent successfully.",
        });
      } catch (err) {
        console.error("Error in /api/contact/send-message:", err.message);
        return res.status(500).json({
          success: false,
          message: "Something went wrong while sending your message. Please try again later.",
        });
      }
    }
  );

  return router;
}
