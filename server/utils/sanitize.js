// eslint-disable-next-line no-control-regex
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HEADER_BREAK_RE = /[\r\n]+/g;

/**
 * Normalizes and trims an email address.
 */
export function normalizeEmail(email) {
  if (typeof email !== "string") return "";
  return email.replace(CONTROL_CHARS_RE, "").replace(HEADER_BREAK_RE, "").trim().toLowerCase();
}

/**
 * Sanitizes single-line text fields (name, subject) by stripping control chars and newlines.
 */
export function sanitizeSingleLine(value, maxLength = 150) {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_RE, "")
    .replace(HEADER_BREAK_RE, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multi-line message text while preserving intentional line breaks.
 */
export function sanitizeMessage(value, maxLength = 5000) {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_RE, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Escapes HTML special characters for safe rendering in HTML email templates.
 */
export function escapeHtml(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validates contact form fields on the backend.
 * Returns { valid: boolean, errors: Record<string, string>, sanitized: object }
 */
export function validateContactPayload({ name, email, subject, message }) {
  const cleanName = sanitizeSingleLine(name, 100);
  const cleanEmail = normalizeEmail(email);
  const cleanSubject = sanitizeSingleLine(subject, 150);
  const cleanMessage = sanitizeMessage(message, 5000);

  const errors = {};

  if (!cleanName || cleanName.length < 2) {
    errors.name = "Name is required and must be at least 2 characters.";
  }

  if (!cleanEmail || cleanEmail.length > 254) {
    errors.email = "Invalid email address.";
  }

  if (!cleanSubject || cleanSubject.length < 2) {
    errors.subject = "Subject is required and must be at least 2 characters.";
  }

  if (!cleanMessage || cleanMessage.length < 10) {
    errors.message = "Message is required and must be at least 10 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    },
  };
}
