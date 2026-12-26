import nodemailer from "nodemailer";
import { config } from "../config/env.js";
import { escapeHtml } from "../utils/sanitize.js";

function resolveEmailProvider() {
  if (config.emailProvider) return config.emailProvider;
  if (config.resendApiKey) return "resend";
  if (config.sendgridApiKey) return "sendgrid";
  if (config.smtp.host && config.smtp.user && config.smtp.pass) return "smtp";
  return "";
}

async function sendViaResend({ to, subject, html, text, replyTo }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${config.emailFromName} <${config.emailFrom}>`,
      to: [to],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend API error (${res.status}): ${body}`);
  }
  return res.json();
}

async function sendViaSendGrid({ to, subject, html, text, replyTo }) {
  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.sendgridApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: config.emailFrom, name: config.emailFromName },
      ...(replyTo ? { reply_to: { email: replyTo } } : {}),
      subject,
      content: [
        { type: "text/plain", value: text },
        { type: "text/html", value: html },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`SendGrid API error (${res.status}): ${body}`);
  }
  return { ok: true };
}

let cachedTransporter = null;

function getSmtpTransporter() {
  if (cachedTransporter) return cachedTransporter;
  cachedTransporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
  });
  return cachedTransporter;
}

async function sendViaSmtp({ to, subject, html, text, replyTo }) {
  const transporter = getSmtpTransporter();
  return transporter.sendMail({
    from: `"${config.emailFromName}" <${config.emailFrom}>`,
    to,
    subject,
    text,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
}

export async function dispatchEmail(payload) {
  const provider = resolveEmailProvider();

  if (provider === "resend") {
    return sendViaResend(payload);
  }
  if (provider === "sendgrid") {
    return sendViaSendGrid(payload);
  }
  if (provider === "smtp") {
    return sendViaSmtp(payload);
  }

  throw new Error(
    "Email service is not configured. Set RESEND_API_KEY, SENDGRID_API_KEY, or SMTP_* environment variables."
  );
}

/**
 * Sends a 6-digit OTP verification email to the visitor.
 */
export async function sendOtpEmail(toEmail, otp, sendFn = dispatchEmail) {
  const safeEmail = escapeHtml(toEmail);
  const safeOtp = escapeHtml(otp);

  const subject = "Your Portfolio Contact Verification Code";
  const text = [
    `Your 6-digit verification code is: ${otp}`,
    "",
    "This code expires in 5 minutes.",
    "If you did not request this code, you can safely ignore this email.",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #0f0a1e; color: #f3f4f6; border-radius: 12px; border: 1px solid #4c1d95;">
      <h2 style="margin-top: 0; color: #c4b5fd;">Email Verification Code</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #d1d5db;">
        Use the 6-digit code below to verify <strong>${safeEmail}</strong> before sending your contact message:
      </p>
      <div style="margin: 24px 0; padding: 16px; text-align: center; background: #1e1b4b; border-radius: 8px; border: 1px solid #6d28d9;">
        <span style="font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #ffffff;">${safeOtp}</span>
      </div>
      <p style="font-size: 13px; color: #9ca3af;">
        This code will expire in <strong>5 minutes</strong>. If you did not request this verification, please ignore this email.
      </p>
    </div>
  `;

  return sendFn({ to: toEmail, subject, text, html });
}

/**
 * Sends the verified contact form submission to the portfolio owner's configured inbox.
 */
export async function sendContactMessageEmail(
  { name, email, subject, message },
  sendFn = dispatchEmail
) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br />");

  const mailSubject = `[Portfolio Contact] ${subject} — from ${name}`;
  const text = [
    `New verified message from your portfolio contact form:`,
    "",
    `Name: ${name}`,
    `Verified Email: ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0f0a1e; color: #f3f4f6; border-radius: 12px; border: 1px solid #4c1d95;">
      <h2 style="margin-top: 0; color: #c4b5fd;">New Portfolio Contact Message</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #9ca3af; width: 130px;"><strong>Sender Name:</strong></td>
          <td style="padding: 8px 0; color: #ffffff;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca3af;"><strong>Verified Email:</strong></td>
          <td style="padding: 8px 0; color: #a78bfa;">${safeEmail} ✓</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca3af;"><strong>Subject:</strong></td>
          <td style="padding: 8px 0; color: #ffffff;">${safeSubject}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #1e1b4b; border-radius: 8px; border: 1px solid #4c1d95; font-size: 14px; line-height: 1.6; color: #e5e7eb;">
        ${safeMessageHtml}
      </div>
    </div>
  `;

  return sendFn({
    to: config.recipientEmail,
    subject: mailSubject,
    text,
    html,
    replyTo: email,
  });
}
