"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";

/**
 * AUTH BACKEND INTEGRATION SCAFFOLD (SIGNUP):
 * Handles partner workspace registration. Accepts work email or organization subdomain,
 * collects credentials, and submits to POST /api/auth/signup.
 */

export default function SignupPage() {
  const identifierId = useId();
  const passwordId = useId();
  const nameId = useId();
  const identifierErrorId = useId();
  const passwordErrorId = useId();

  const [step, setStep] = useState<1 | 2>(1);
  const [identifier, setIdentifier] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [identifierError, setIdentifierError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [signupSuccessMsg, setSignupSuccessMsg] = useState("");

  const validateIdentifier = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return "Work Email or Workspace URL is required.";

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isSubdomain = /^[a-zA-Z0-9-.]+(\.alignx\.io)?$/.test(trimmed);

    if (!isEmail && !isSubdomain) {
      return "Please enter a valid work email (e.g. alex@company.com) or workspace URL (e.g. company.alignx.io).";
    }
    return "";
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateIdentifier(identifier);
    if (error) {
      setIdentifierError(error);
      return;
    }
    setIdentifierError("");
    setStep(2);
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      return;
    }
    setPasswordError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
          name: fullName.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSignupSuccessMsg("Workspace account created successfully! Setting up your partner workspace...");
      } else {
        setPasswordError(data.message || "Failed to create account. Please try again.");
      }
    } catch {
      setPasswordError("Network error while creating account.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      heading="Create your AlignX account"
      subheading="Get started with your partner workspace"
    >
      {signupSuccessMsg ? (
        <div style={{ background: "#ECFDF5", border: "1px solid #A7F3D0", padding: "16px", borderRadius: "12px", color: "#065F46", fontSize: "14px", fontWeight: 600, textAlign: "center" }}>
          ✓ {signupSuccessMsg}
        </div>
      ) : (
        <>
          {step === 1 ? (
            <form onSubmit={handleStep1Submit} noValidate>
              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor={identifierId} className="field-label">
                    Work Email or Workspace URL
                  </label>
                  <Link href="/forgot-workspace" className="link-forgot">
                    Need workspace lookup?
                  </Link>
                </div>

                <input
                  id={identifierId}
                  type="text"
                  className={`form-input ${identifierError ? "has-error" : ""}`}
                  placeholder="you@company.com or yourcompany.alignx.io"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (identifierError) setIdentifierError("");
                  }}
                  aria-describedby={identifierError ? identifierErrorId : undefined}
                  autoFocus
                  autoComplete="email"
                />
                {identifierError && (
                  <div id={identifierErrorId} className="inline-error" role="alert">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {identifierError}
                  </div>
                )}
              </div>

              <button type="submit" className="btn-primary-pill">
                <span>Continue to Password</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>
          ) : (
            <form onSubmit={handleStep2Submit} noValidate>
              <div className="step-email-badge">
                <span className="user-identifier-text">{identifier}</span>
                <button
                  type="button"
                  className="btn-change-identifier"
                  onClick={() => {
                    setStep(1);
                    setPasswordError("");
                  }}
                >
                  Change
                </button>
              </div>

              <div className="form-group">
                <label htmlFor={nameId} className="field-label">
                  Full Name (Optional)
                </label>
                <input
                  id={nameId}
                  type="text"
                  className="form-input"
                  placeholder="e.g. Alex Morgan"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor={passwordId} className="field-label">
                    Create Password
                  </label>
                </div>

                <div className="input-wrapper">
                  <input
                    id={passwordId}
                    type={showPassword ? "text" : "password"}
                    className={`form-input ${passwordError ? "has-error" : ""}`}
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError("");
                    }}
                    aria-describedby={passwordError ? passwordErrorId : undefined}
                    autoFocus
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="toggle-pwd-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    title={showPassword ? "Hide password" : "Show password"}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                {passwordError && (
                  <div id={passwordErrorId} className="inline-error" role="alert">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {passwordError}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary-pill"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg className="spinner-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10" strokeDasharray="32" strokeDashoffset="10" />
                    </svg>
                    <span>Creating account…</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="divider-row">
            <span className="divider-text">or</span>
          </div>

          <Link href="/login/sso" className="btn-sso-outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2F5FDE" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Sign up with SSO
          </Link>

          <p className="auth-cross-prompt">
            Already have an account?{" "}
            <Link href="/login" className="link-blue-bold">
              Log in
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
