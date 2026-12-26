import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createApp } from "../app.js";
import { createOtpStore } from "../services/otpStore.js";
import { verifyEmailDeliverability } from "../services/emailVerifier.js";

function startTestServer(deps = {}) {
  const app = createApp({ disableRateLimit: true, ...deps });
  const server = http.createServer(app);
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((r) => server.close(r)),
      });
    });
  });
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return { status: res.status, data };
}

test("Email verifier rejects malformed, disposable, and non-MX domains", async () => {
  const noMx = async () => [];
  const validMx = async () => [{ exchange: "mx.gmail.com", priority: 10 }];

  const malformed = await verifyEmailDeliverability("not-an-email", { resolveMx: validMx });
  assert.equal(malformed.valid, false);

  const disposable = await verifyEmailDeliverability("user@mailinator.com", {
    resolveMx: validMx,
  });
  assert.equal(disposable.valid, false);

  const missingMx = await verifyEmailDeliverability("user@nonexistent-domain-xyz.com", {
    resolveMx: noMx,
  });
  assert.equal(missingMx.valid, false);

  const valid = await verifyEmailDeliverability("Visitor@Gmail.com", {
    resolveMx: validMx,
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.email, "visitor@gmail.com");
});

test("Complete flow: valid email -> send OTP -> verify OTP -> send message", async () => {
  let currentTime = 1_000_000;
  const otpStore = createOtpStore({
    secret: "test-secret-key",
    now: () => currentTime,
  });

  const sentOtps = [];
  const sentMessages = [];

  const { baseUrl, close } = await startTestServer({
    otpStore,
    verifyEmailDeliverability: async (email) => ({ valid: true, email }),
    sendOtpEmail: async (email, otp) => {
      sentOtps.push({ email, otp });
    },
    sendContactMessageEmail: async (payload) => {
      sentMessages.push(payload);
    },
  });

  try {
    // 1. Send OTP
    const sendOtpRes = await postJson(`${baseUrl}/api/contact/send-otp`, {
      email: "alice@gmail.com",
    });
    assert.equal(sendOtpRes.status, 200);
    assert.equal(sendOtpRes.data.success, true);
    assert.equal(sentOtps.length, 1);
    assert.match(sentOtps[0].otp, /^\d{6}$/);

    // 2. Verify OTP
    const verifyRes = await postJson(`${baseUrl}/api/contact/verify-otp`, {
      email: "alice@gmail.com",
      otp: sentOtps[0].otp,
    });
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyRes.data.success, true);
    assert.ok(verifyRes.data.verificationToken);

    // 3. Submit contact message
    const msgRes = await postJson(`${baseUrl}/api/contact/send-message`, {
      name: "Alice\r\nSmith",
      email: "alice@gmail.com",
      subject: "Project Inquiry",
      message: "Hello Rahul, I would like to discuss a full-stack project with you.",
      verificationToken: verifyRes.data.verificationToken,
    });
    assert.equal(msgRes.status, 200);
    assert.equal(msgRes.data.success, true);
    assert.equal(sentMessages.length, 1);
    assert.equal(sentMessages[0].name, "Alice Smith");
    assert.equal(sentMessages[0].email, "alice@gmail.com");
  } finally {
    await close();
  }
});

test("OTP expires after 5 minutes and resend cooldown is enforced", async () => {
  let currentTime = 1_000_000;
  const otpStore = createOtpStore({
    secret: "test-secret-key",
    ttlMs: 300_000, // 5 minutes
    cooldownMs: 60_000, // 60 seconds
    now: () => currentTime,
  });

  const sentOtps = [];
  const { baseUrl, close } = await startTestServer({
    otpStore,
    verifyEmailDeliverability: async (email) => ({ valid: true, email }),
    sendOtpEmail: async (email, otp) => sentOtps.push({ email, otp }),
    sendContactMessageEmail: async () => {},
  });

  try {
    const first = await postJson(`${baseUrl}/api/contact/send-otp`, {
      email: "bob@gmail.com",
    });
    assert.equal(first.status, 200);

    // Immediate resend should be blocked by 60s cooldown
    const tooSoon = await postJson(`${baseUrl}/api/contact/send-otp`, {
      email: "bob@gmail.com",
    });
    assert.equal(tooSoon.status, 429);
    assert.equal(tooSoon.data.success, false);

    // Advance clock past 5 minutes
    currentTime += 301_000;

    const expiredVerify = await postJson(`${baseUrl}/api/contact/verify-otp`, {
      email: "bob@gmail.com",
      otp: sentOtps[0].otp,
    });
    assert.equal(expiredVerify.status, 400);
    assert.match(expiredVerify.data.message, /expired/i);
  } finally {
    await close();
  }
});

test("OTP verification locks out after max failed attempts", async () => {
  const otpStore = createOtpStore({
    secret: "test-secret-key",
    maxAttempts: 3,
  });

  const sentOtps = [];
  const { baseUrl, close } = await startTestServer({
    otpStore,
    verifyEmailDeliverability: async (email) => ({ valid: true, email }),
    sendOtpEmail: async (email, otp) => sentOtps.push({ email, otp }),
    sendContactMessageEmail: async () => {},
  });

  try {
    await postJson(`${baseUrl}/api/contact/send-otp`, { email: "carol@gmail.com" });
    const wrongOtp = sentOtps[0].otp === "000000" ? "111111" : "000000";

    const a1 = await postJson(`${baseUrl}/api/contact/verify-otp`, {
      email: "carol@gmail.com",
      otp: wrongOtp,
    });
    assert.equal(a1.status, 400);

    const a2 = await postJson(`${baseUrl}/api/contact/verify-otp`, {
      email: "carol@gmail.com",
      otp: wrongOtp,
    });
    assert.equal(a2.status, 400);

    const a3 = await postJson(`${baseUrl}/api/contact/verify-otp`, {
      email: "carol@gmail.com",
      otp: wrongOtp,
    });
    assert.equal(a3.status, 429);
    assert.match(a3.data.message, /too many failed/i);
  } finally {
    await close();
  }
});

test("Rejects unverified message submission and missing fields", async () => {
  const otpStore = createOtpStore({ secret: "test-secret-key" });
  const { baseUrl, close } = await startTestServer({
    otpStore,
    verifyEmailDeliverability: async (email) => ({ valid: true, email }),
    sendOtpEmail: async () => {},
    sendContactMessageEmail: async () => {},
  });

  try {
    const noToken = await postJson(`${baseUrl}/api/contact/send-message`, {
      name: "Dave",
      email: "dave@gmail.com",
      subject: "Hello",
      message: "This is a test message with enough length.",
      verificationToken: "",
    });
    assert.equal(noToken.status, 403);

    const missingFields = await postJson(`${baseUrl}/api/contact/send-message`, {
      name: "",
      email: "dave@gmail.com",
      subject: "",
      message: "short",
      verificationToken: "fake.token",
    });
    assert.equal(missingFields.status, 400);
  } finally {
    await close();
  }
});
