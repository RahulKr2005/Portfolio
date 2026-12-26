import { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaPaperPlane,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaComments,
  FaCopy,
  FaCheck,
  FaSpinner,
  FaCheckCircle,
  FaExclamationCircle,
  FaShieldAlt,
} from "react-icons/fa";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";

const EMAIL_FORMAT_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const formatSeconds = (totalSeconds) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
};

const Contact = () => {
  const turnstileRef = useRef(null);
  const turnstileWidgetId = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // Email OTP verification state
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [challengeToken, setChallengeToken] = useState("");
  const [verificationToken, setVerificationToken] = useState("");
  const [otpExpiresIn, setOtpExpiresIn] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [senderInfo, setSenderInfo] = useState({ name: "", email: "" });
  const [turnstileToken, setTurnstileToken] = useState("");

  const directEmail = "r26056824@gmail.com";

  // Countdown timers for OTP expiry (5 min) and resend cooldown (60s)
  useEffect(() => {
    if (otpExpiresIn <= 0 && resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setOtpExpiresIn((prev) => (prev > 0 ? prev - 1 : 0));
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpExpiresIn, resendCooldown]);

  // Optional Cloudflare Turnstile widget
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || isSuccess) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current) return;
      if (turnstileWidgetId.current !== null) return;
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "dark",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existingScript = document.querySelector('script[data-turnstile="true"]');
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.turnstile = "true";
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      existingScript.addEventListener("load", renderWidget);
      return () => existingScript.removeEventListener("load", renderWidget);
    }
  }, [isSuccess]);

  const resetTurnstile = () => {
    if (window.turnstile && turnstileWidgetId.current !== null) {
      window.turnstile.reset(turnstileWidgetId.current);
      setTurnstileToken("");
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    toast.success("Email copied to clipboard! 📋", {
      position: "top-right",
      autoClose: 2500,
      theme: "dark",
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleEmailChange = (e) => {
    const nextEmail = e.target.value;
    setEmail(nextEmail);
    if (isEmailVerified || otpSent || verificationToken || challengeToken) {
      setIsEmailVerified(false);
      setOtpSent(false);
      setChallengeToken("");
      setVerificationToken("");
      setOtp("");
      setOtpExpiresIn(0);
      setResendCooldown(0);
    }
    if (errorMessage) setErrorMessage("");
  };

  const handleSendOtp = async () => {
    setErrorMessage("");
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !EMAIL_FORMAT_RE.test(trimmedEmail)) {
      const msg = "Invalid email address.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      const msg = "Please complete the security verification check.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    setIsSendingOtp(true);
    try {
      const response = await fetch(`${API_BASE}/api/contact/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          turnstileToken,
          website: honeypot,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        const msg = data.message || "Invalid email address.";
        setErrorMessage(msg);
        toast.error(msg, { position: "top-right", theme: "dark" });
        if (data.retryAfterSeconds) {
          setResendCooldown(data.retryAfterSeconds);
        }
        return;
      }

      setOtpSent(true);
      setIsEmailVerified(false);
      setChallengeToken(data.challengeToken || "");
      setVerificationToken("");
      setOtp("");
      setOtpExpiresIn(data.expiresInSeconds || 300);
      setResendCooldown(data.cooldownSeconds || 60);
      toast.success(data.message || "OTP sent successfully.", {
        position: "top-right",
        autoClose: 4000,
        theme: "dark",
      });
    } catch {
      const msg = "Something went wrong. Please check your connection and try again.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    setErrorMessage("");
    const trimmedOtp = otp.trim();

    if (!/^\d{6}$/.test(trimmedOtp)) {
      const msg = "Please enter the 6-digit OTP sent to your email.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    if (otpExpiresIn <= 0) {
      const msg = "OTP expired. Please request a new OTP.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const response = await fetch(`${API_BASE}/api/contact/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: trimmedOtp,
          challengeToken,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.verificationToken) {
        const msg = data.message || "Invalid OTP.";
        setErrorMessage(msg);
        toast.error(msg, { position: "top-right", theme: "dark" });
        return;
      }

      setIsEmailVerified(true);
      setVerificationToken(data.verificationToken);
      setOtpExpiresIn(0);
      toast.success(data.message || "OTP verified successfully.", {
        position: "top-right",
        autoClose: 3500,
        theme: "dark",
      });
    } catch {
      const msg = "Something went wrong while verifying OTP.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      const msg = "Name is required and must be at least 2 characters.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    if (!trimmedEmail || !EMAIL_FORMAT_RE.test(trimmedEmail)) {
      const msg = "Invalid email address.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    if (!isEmailVerified || !verificationToken) {
      const msg = "Email verification required. Please verify your email with OTP first.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    if (trimmedSubject.length < 2) {
      const msg = "Subject is required and must be at least 2 characters.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    if (trimmedMessage.length < 10) {
      const msg = "Message is required and must be at least 10 characters.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
      return;
    }

    setIsSubmitting(true);
    setSenderInfo({ name: trimmedName, email: trimmedEmail });

    try {
      const response = await fetch(`${API_BASE}/api/contact/send-message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          verificationToken,
          turnstileToken,
          website: honeypot,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        setIsSuccess(true);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setOtp("");
        setOtpSent(false);
        setIsEmailVerified(false);
        setVerificationToken("");
        setOtpExpiresIn(0);
        setResendCooldown(0);
        resetTurnstile();
        toast.success("Message sent successfully.", {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
        });
      } else {
        const msg = result.message || "Something went wrong.";
        setErrorMessage(msg);
        toast.error(msg, { position: "top-right", theme: "dark" });
      }
    } catch {
      const msg = "Something went wrong. Please try again later.";
      setErrorMessage(msg);
      toast.error(msg, { position: "top-right", theme: "dark" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenGmailDirect = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || "Portfolio Inquiry";
    const trimmedMessage = message.trim();

    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      directEmail
    )}&su=${encodeURIComponent(
      trimmedSubject + (trimmedName ? " - " + trimmedName : "")
    )}&body=${encodeURIComponent(
      (trimmedName ? "Sender Name: " + trimmedName + "\n" : "") +
        (trimmedEmail ? "Sender Email: " + trimmedEmail + "\n\n" : "\n") +
        "Message:\n" +
        trimmedMessage
    )}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative py-20 px-[6vw] lg:px-[12vw] font-sans"
    >
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          SEND A <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">MESSAGE</span>
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full shadow-[0_0_12px_rgba(130,69,236,0.8)]"></div>
        <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-medium">
          Have a project, job opportunity, or question? Send a message directly to my inbox!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
        
        {/* Left Side Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gray-950/70 backdrop-blur-xl p-6 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FaComments className="text-purple-400" />
              Let&apos;s Connect
            </h3>

            <p className="text-xs sm:text-sm text-gray-300 mb-6 leading-relaxed">
              My inbox is always open. Whether you have an inquiry, project proposal, or want to discuss DevOps & Full-Stack engineering, send a message and I will respond promptly.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-purple-400 shrink-0">
                  <FaEnvelope size={18} />
                </div>
                <div className="overflow-hidden flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Direct Email</h4>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-900/40 hover:bg-purple-800/60 border border-purple-500/30 text-purple-200 transition"
                      title="Copy Email Address"
                    >
                      {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                      <span>{copied ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <a
                    href={`mailto:${directEmail}`}
                    className="text-sm font-semibold text-white hover:text-purple-300 transition break-all block mt-1"
                  >
                    {directEmail}
                  </a>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${directEmail}&su=Portfolio%20Inquiry`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[11px] text-purple-400 hover:text-purple-300 underline mt-1"
                  >
                    Open directly in Gmail Web &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-purple-400 shrink-0">
                  <FaMapMarkerAlt size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</h4>
                  <p className="text-sm font-semibold text-white leading-snug">
                    ABES Engineering College, Ghaziabad, UP, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Connection */}
            <div className="mt-8 pt-6 border-t border-purple-500/20">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Connect Directly</h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/RahulKr2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 border border-purple-500/20 text-gray-300 hover:text-white hover:border-purple-500/50 text-xs font-semibold transition"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/rahul-kumar-50275b380"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 border border-purple-500/20 text-gray-300 hover:text-white hover:border-purple-500/50 text-xs font-semibold transition"
                >
                  <FaLinkedin /> LinkedIn
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side Form */}
        <div className="lg:col-span-7">
          <div className="bg-gray-950/70 backdrop-blur-xl p-8 rounded-3xl border border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative">
            <h3 className="text-2xl font-bold text-white mb-2">
              Send Me A Message 📩
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mb-6">
              Verify your email with a 6-digit OTP and send your message directly to{" "}
              <strong className="text-purple-300">{directEmail}</strong>.
            </p>

            {isSuccess ? (
              <div className="py-10 px-6 text-center rounded-2xl bg-purple-950/40 border border-purple-500/30">
                <div className="w-16 h-16 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center mx-auto mb-4 text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                  <FaCheckCircle size={32} />
                </div>
                <h4 className="text-2xl font-extrabold text-white mb-2">Message Delivered! 🎉</h4>
                <p className="text-sm text-gray-300 max-w-md mx-auto mb-4 leading-relaxed">
                  Thank you, <strong className="text-purple-300">{senderInfo.name || "friend"}</strong>! Your message was sent directly to Rahul&apos;s email (<strong className="text-purple-300">{directEmail}</strong>). A reply will be sent to your verified email (<strong className="text-purple-300">{senderInfo.email}</strong>) shortly.
                </p>

                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs transition shadow-[0_0_15px_rgba(130,69,236,0.5)]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={sendEmail} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
                    <FaExclamationCircle className="text-red-400 shrink-0 text-sm" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="user_name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      maxLength={100}
                      className="w-full p-3.5 rounded-xl bg-gray-900/90 text-white placeholder-gray-500 text-sm border border-purple-500/20 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">
                      Your Email *
                      {isEmailVerified && (
                        <span className="ml-2 inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                          <FaCheckCircle /> Verified
                        </span>
                      )}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        name="user_email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="Enter your email"
                        required
                        maxLength={254}
                        className="w-full p-3.5 rounded-xl bg-gray-900/90 text-white placeholder-gray-500 text-sm border border-purple-500/20 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                      />
                      {!isEmailVerified && (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          disabled={isSendingOtp || resendCooldown > 0}
                          className="shrink-0 px-3.5 py-2 rounded-xl bg-purple-900/50 hover:bg-purple-800/70 disabled:opacity-60 disabled:cursor-not-allowed border border-purple-500/30 text-purple-200 text-xs font-semibold transition flex items-center gap-1.5"
                          title="Send 6-digit verification OTP"
                        >
                          {isSendingOtp ? (
                            <FaSpinner className="animate-spin" />
                          ) : (
                            <FaShieldAlt className="text-purple-400" />
                          )}
                          <span>
                            {isSendingOtp
                              ? "Sending..."
                              : resendCooldown > 0
                                ? `${resendCooldown}s`
                                : otpSent
                                  ? "Resend"
                                  : "Verify"}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* OTP Verification Box */}
                {otpSent && !isEmailVerified && (
                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-gray-300 font-medium">
                        Enter the 6-digit OTP sent to{" "}
                        <strong className="text-purple-300">{email.trim()}</strong>
                      </span>
                      {otpExpiresIn > 0 ? (
                        <span className="text-purple-300 font-semibold">
                          Expires in {formatSeconds(otpExpiresIn)}
                        </span>
                      ) : (
                        <span className="text-red-400 font-semibold">
                          OTP expired
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit OTP"
                        className="flex-1 p-3 rounded-xl bg-gray-900/90 text-white placeholder-gray-500 text-sm tracking-[0.25em] font-semibold border border-purple-500/30 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyOtp}
                        disabled={isVerifyingOtp || otp.length !== 6 || otpExpiresIn <= 0}
                        className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-2"
                      >
                        {isVerifyingOtp ? (
                          <>
                            <FaSpinner className="animate-spin" />
                            <span>Verifying...</span>
                          </>
                        ) : (
                          <>
                            <FaCheck />
                            <span>Verify OTP</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={isSendingOtp || resendCooldown > 0}
                        className="px-4 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed border border-purple-500/30 text-purple-200 font-semibold text-xs transition"
                      >
                        {resendCooldown > 0 ? `Resend (${resendCooldown}s)` : "Resend OTP"}
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What is this message about?"
                    required
                    maxLength={150}
                    className="w-full p-3.5 rounded-xl bg-gray-900/90 text-white placeholder-gray-500 text-sm border border-purple-500/20 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    rows="4"
                    required
                    maxLength={5000}
                    className="w-full p-3.5 rounded-xl bg-gray-900/90 text-white placeholder-gray-500 text-sm border border-purple-500/20 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition"
                  />
                </div>

                {TURNSTILE_SITE_KEY && (
                  <div ref={turnstileRef} className="pt-1" />
                )}

                {!isEmailVerified && (
                  <p className="text-xs text-purple-300/90 flex items-center gap-1.5">
                    <FaShieldAlt className="text-purple-400 shrink-0" />
                    <span>Email verification required before sending your message.</span>
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || !isEmailVerified}
                    className={`flex-1 py-4 rounded-xl text-white font-bold text-sm sm:text-base transition-all duration-300 shadow-[0_0_20px_rgba(130,69,236,0.5)] flex items-center justify-center gap-2 ${
                      isSubmitting || !isEmailVerified
                        ? "bg-purple-800/80 cursor-not-allowed opacity-60"
                        : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transform hover:scale-[1.01]"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="animate-spin text-lg" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="text-base" />
                        <span>Send Message Directly</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenGmailDirect}
                    className="py-4 px-5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-purple-500/30 text-purple-200 hover:text-white font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md hover:border-purple-500/60"
                    title="Open directly in Gmail Compose with pre-filled message"
                  >
                    <FaEnvelope className="text-purple-400" />
                    <span>Send via Gmail</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
