import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AUTH_SALT = "a2z-hub-v1:";
const DEFAULT_EMAIL_HASH = "3053461cb8ce1d333d499d91bd69712d51c91dd3241d08739f2937f533cf5e44";
const DEFAULT_PASS_HASH = "68875510cb6f31179df0c73240f03a4d3a900e40cb51781a09adf6993396638c";

export const AUTH_SESSION_LS = "dsa_auth_session_v1";
const AUTH_ATTEMPTS_LS = "dsa_auth_attempts_v1";
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 30000;

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(AUTH_SALT + text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function isAuthUnlocked() {
  try {
    if (sessionStorage.getItem(AUTH_SESSION_LS) === "ok") return true;
    const raw = localStorage.getItem(AUTH_SESSION_LS);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed?.ok === true && parsed?.v === 1;
  } catch {
    return false;
  }
}

export function clearAuthSession() {
  try { sessionStorage.removeItem(AUTH_SESSION_LS); } catch {}
  try { localStorage.removeItem(AUTH_SESSION_LS); } catch {}
}

function loadAttempts() {
  try {
    const raw = JSON.parse(localStorage.getItem(AUTH_ATTEMPTS_LS));
    if (raw && typeof raw.count === "number") return raw;
  } catch {}
  return { count: 0, lockedUntil: 0 };
}

function saveAttempts(state) {
  try { localStorage.setItem(AUTH_ATTEMPTS_LS, JSON.stringify(state)); } catch {}
}

export default function AuthGate({ onUnlock }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [checking, setChecking] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [attempts, setAttempts] = useState(loadAttempts);
  const [now, setNow] = useState(Date.now());

  const remainingLockSec = Math.max(0, Math.ceil((attempts.lockedUntil - now) / 1000));
  const isLockedOut = remainingLockSec > 0;

  useEffect(() => {
    if (!isLockedOut) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [isLockedOut]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (checking || success || isLockedOut) return;

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError("Please enter both email and password.");
      setShakeKey((k) => k + 1);
      return;
    }

    setChecking(true);
    setError("");

    try {
      const [emailHash, passHash] = await Promise.all([
        sha256Hex(cleanEmail),
        sha256Hex(password),
      ]);

      // Small deliberate pause for crisp verification feedback
      await new Promise((r) => setTimeout(r, 280));

      const emailOk = timingSafeEqualHex(emailHash, DEFAULT_EMAIL_HASH);
      const passOk = timingSafeEqualHex(passHash, DEFAULT_PASS_HASH);

      if (emailOk && passOk) {
        const cleanAttempts = { count: 0, lockedUntil: 0 };
        setAttempts(cleanAttempts);
        saveAttempts(cleanAttempts);

        if (remember) {
          localStorage.setItem(
            AUTH_SESSION_LS,
            JSON.stringify({ ok: true, v: 1, at: Date.now() })
          );
          sessionStorage.setItem(AUTH_SESSION_LS, "ok");
        } else {
          localStorage.removeItem(AUTH_SESSION_LS);
          sessionStorage.setItem(AUTH_SESSION_LS, "ok");
        }

        setSuccess(true);
        setTimeout(() => onUnlock?.(), 520);
      } else {
        const nextCount = attempts.count + 1;
        const lockedUntil = nextCount >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0;
        const nextState = { count: lockedUntil ? 0 : nextCount, lockedUntil };
        setAttempts(nextState);
        saveAttempts(nextState);
        setNow(Date.now());
        setShakeKey((k) => k + 1);
        setError(
          lockedUntil
            ? "Too many incorrect attempts. Please wait 30 seconds before trying again."
            : `Invalid email or password. (${MAX_ATTEMPTS - nextCount} attempt${MAX_ATTEMPTS - nextCount === 1 ? "" : "s"} left)`
        );
      }
    } catch {
      setError("Verification failed in this browser. Try refreshing or using a modern browser.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#070B14",
        color: "#E6EDF3",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: [
            "radial-gradient(620px circle at 18% 18%, rgba(139,92,246,0.22), transparent 58%)",
            "radial-gradient(540px circle at 84% 82%, rgba(34,211,238,0.14), transparent 56%)",
            "radial-gradient(460px circle at 50% 50%, rgba(16,185,129,0.06), transparent 65%)",
          ].join(", "),
        }}
      />
      {/* Subtle Tech Dot Grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: "radial-gradient(rgba(148,163,184,0.11) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(circle at center, black 35%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 35%, transparent 85%)",
        }}
      />

      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          x: error && !success ? [0, -8, 8, -5, 5, 0] : 0,
        }}
        transition={{ duration: error ? 0.36 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 428,
          borderRadius: 22,
          padding: "30px 28px 24px",
          background: "linear-gradient(165deg, rgba(16,22,36,0.92) 0%, rgba(10,14,24,0.96) 100%)",
          border: `1px solid ${success ? "rgba(74,222,128,0.45)" : "rgba(255,255,255,0.1)"}`,
          boxShadow: success
            ? "0 28px 70px -18px rgba(16,185,129,0.42), 0 0 0 1px rgba(74,222,128,0.22)"
            : "0 28px 70px -18px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
        }}
      >
        {/* Top Accent Line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 28,
            right: 28,
            height: 2,
            borderRadius: 99,
            background: success
              ? "linear-gradient(90deg, transparent, #4ADE80, transparent)"
              : "linear-gradient(90deg, transparent, #A78BFA, #22D3EE, transparent)",
          }}
        />

        {/* Brand Header */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: 24 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: success
                ? "linear-gradient(135deg, #10B981, #059669)"
                : "linear-gradient(135deg, #7C3AED 0%, #4F46E5 55%, #06B6D4 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: success ? 24 : 18,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.04em",
              boxShadow: success
                ? "0 10px 28px -6px rgba(16,185,129,0.6)"
                : "0 10px 28px -6px rgba(124,58,237,0.62)",
              marginBottom: 14,
              transition: "all 0.28s ease",
            }}
          >
            {success ? "✓" : "SS"}
          </div>
          <div style={{ fontSize: 21, fontWeight: 900, letterSpacing: "-0.03em", color: "#FFFFFF" }}>
            A2Z Revision Hub
          </div>
          <div style={{ fontSize: 12.5, color: "#94A3B8", marginTop: 4 }}>
            {success ? "Identity verified — unlocking your workspace…" : "Verify your account to access your personal DSA hub"}
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Email Field */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label
              htmlFor="a2z-auth-email"
              style={{ fontSize: 11, fontWeight: 700, color: "#CBD5E1", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Email Address
            </label>
            <input
              id="a2z-auth-email"
              type="email"
              autoComplete="email"
              autoFocus
              disabled={checking || success || isLockedOut}
              placeholder="name@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "11px 13px",
                borderRadius: 11,
                background: "rgba(9,13,22,0.85)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#F8FAFC",
                fontSize: 13.5,
                outline: "none",
                transition: "border-color 0.18s ease, box-shadow 0.18s ease",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(167,139,250,0.72)";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.18)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Password Field */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label
              htmlFor="a2z-auth-pass"
              style={{ fontSize: 11, fontWeight: 700, color: "#CBD5E1", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="a2z-auth-pass"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                disabled={checking || success || isLockedOut}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (error) setError(""); }}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "11px 44px 11px 13px",
                  borderRadius: 11,
                  background: "rgba(9,13,22,0.85)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#F8FAFC",
                  fontSize: 13.5,
                  outline: "none",
                  transition: "border-color 0.18s ease, box-shadow 0.18s ease",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(167,139,250,0.72)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(139,92,246,0.18)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "Hide password" : "Show password"}
                style={{
                  position: "absolute",
                  right: 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#94A3B8",
                  cursor: "pointer",
                  padding: "4px 6px",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Remember Device Toggle */}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontSize: 12.2,
              color: "#CBD5E1",
              cursor: "pointer",
              userSelect: "none",
              marginTop: 2,
            }}
          >
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              disabled={checking || success}
              style={{ width: 15, height: 15, accentColor: "#8B5CF6", cursor: "pointer" }}
            />
            <span>Keep me signed in on this browser</span>
          </label>

          {/* Error / Lockout Alert */}
          <AnimatePresence>
            {(error || isLockedOut) && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                style={{
                  padding: "9px 11px",
                  borderRadius: 10,
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#FCA5A5",
                  background: "rgba(239,68,68,0.14)",
                  border: "1px solid rgba(248,113,113,0.35)",
                  lineHeight: 1.45,
                }}
              >
                ⚠ {isLockedOut ? `Too many attempts. Try again in ${remainingLockSec}s.` : error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={checking || success || isLockedOut}
            whileHover={!checking && !success && !isLockedOut ? { scale: 1.015 } : undefined}
            whileTap={!checking && !success && !isLockedOut ? { scale: 0.985 } : undefined}
            style={{
              marginTop: 4,
              width: "100%",
              padding: "12px 16px",
              borderRadius: 12,
              border: "none",
              cursor: checking || success || isLockedOut ? "not-allowed" : "pointer",
              fontSize: 13.5,
              fontWeight: 800,
              letterSpacing: "0.01em",
              color: "#FFFFFF",
              background: success
                ? "linear-gradient(135deg, #10B981, #059669)"
                : isLockedOut
                ? "rgba(71,85,105,0.65)"
                : "linear-gradient(135deg, #7C3AED 0%, #6366F1 55%, #0891B2 100%)",
              boxShadow: success
                ? "0 10px 26px -8px rgba(16,185,129,0.55)"
                : isLockedOut
                ? "none"
                : "0 10px 26px -8px rgba(124,58,237,0.58)",
              opacity: checking ? 0.8 : 1,
              transition: "all 0.2s ease",
            }}
          >
            {success
              ? "✓ Access Granted"
              : checking
              ? "🔐 Verifying…"
              : isLockedOut
              ? `Locked (${remainingLockSec}s)`
              : "Unlock Workspace →"}
          </motion.button>
        </form>

        {/* Footer Quote & Trust Pill */}
        <div
          style={{
            marginTop: 22,
            paddingTop: 15,
            borderTop: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 11.5, color: "#94A3B8", fontStyle: "italic" }}>
            “One placement can change generations.” <span style={{ color: "#C4B5FD", fontStyle: "normal", fontWeight: 700 }}>— Striver</span>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "3px 10px",
              borderRadius: 99,
              fontSize: 10.5,
              fontWeight: 700,
              color: "#94A3B8",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80", boxShadow: "0 0 8px #4ADE80" }} />
            SHA-256 Local Verification
          </div>
        </div>
      </motion.div>
    </div>
  );
}
