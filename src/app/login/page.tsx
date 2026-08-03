"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";

/**
 * AUTH BACKEND INTEGRATION SCAFFOLD (LOGIN):
 * This Next.js page handles client-side validation and submits authentication
 * payloads to the backend API route at POST /api/auth/login.
 */

export default function LoginPage() {
  const router = useRouter();

  // Accessibility Form Field IDs
  const identifierId = useId();
  const passwordId = useId();
  const identifierErrorId = useId();
  const passwordErrorId = useId();

  // Multi-step form state: 1 = Identifier (Email/Workspace), 2 = Password
  const [step, setStep] = useState<1 | 2>(1);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Validation & Loading States
  const [identifierError, setIdentifierError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [authSuccessMsg, setAuthSuccessMsg] = useState("");

  // Validate work email, workspace subdomain, or organization name
  const validateIdentifier = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return "Email or Workspace URL is required.";
    if (trimmed.length < 2) {
      return "Please enter a valid work email or workspace URL.";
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
    const trimmedPwd = password.trim();

    if (!trimmedPwd) {
      setPasswordError("Password is required.");
      return;
    }

    if (trimmedPwd.length < 6) {
      setPasswordError("Invalid password. Password must be at least 6 characters long.");
      return;
    }

    setPasswordError("");
    setIsLoading(true);

    try {
      // POST to scaffolded authentication backend API
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        const rawIdentifier = identifier.trim();
        const userName = rawIdentifier.includes("@")
          ? rawIdentifier.split("@")[0].replace(/[^a-zA-Z0-9]/g, " ")
          : rawIdentifier.replace(/\.(alignx\.(io|in)|com|org|co)$/, "");

        const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1);

        const userObj = {
          name: formattedName || "Partner Admin",
          email: rawIdentifier,
          company: data.user?.workspace ? `${data.user.workspace} Workspace` : rawIdentifier,
          workspaceUrl: rawIdentifier,
          isLoggedIn: true,
        };
        try {
          localStorage.setItem("alignx_user", JSON.stringify(userObj));
        } catch (e) {
          console.warn("Session storage error", e);
        }

        setAuthSuccessMsg(`Logged in successfully as ${rawIdentifier}!`);
        setTimeout(() => {
          router.push("/");
        }, 1200);
      } else {
        setPasswordError(data.message || "Invalid credentials provided.");
      }
    } catch {
      setPasswordError("Authentication request failed. Please check your network connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      heading="Welcome to AlignX ChannelOS"
      subheading="Log in to your partner workspace"
    >
      {authSuccessMsg ? (
        <div style={{ background: "#ECFDF5", border: "1.5px solid #A7F3D0", padding: "24px 20px", borderRadius: "16px", color: "#065F46", fontSize: "14px", fontWeight: 600, textAlign: "center", boxShadow: "0 10px 25px rgba(16, 185, 129, 0.12)" }}>
          <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#10B981", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: "20px" }}>
            ✓
          </div>
          <div style={{ fontSize: "17px", fontWeight: 800, color: "#065F46", marginBottom: "6px" }}>
            Logged in Successfully!
          </div>
          <p style={{ margin: "0 0 16px", color: "#047857", fontSize: "13.5px", fontWeight: 500 }}>
            Authenticated as <strong>{identifier.trim()}</strong>. Redirecting to workspace...
          </p>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "#2F5FDE",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "13.5px",
            }}
          >
            Go to Localhost Home →
          </Link>
        </div>
      ) : (
        <>
          {step === 1 ? (
            /* STEP 1: EMAIL OR WORKSPACE URL ENTRY */
            <form onSubmit={handleStep1Submit} noValidate>
              <div className="form-group">
                <div className="form-label-row">
                  <label htmlFor={identifierId} className="field-label">
                    Email or Workspace URL
                  </label>
                  <Link href="/forgot-workspace" className="link-forgot">
                    Forgot your workspace?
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
                  autoComplete="username"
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
                <span>Continue with Password</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>
          ) : (
            /* STEP 2: PASSWORD ENTRY */
            <form onSubmit={handleStep2Submit} noValidate>
              {/* Workspace / Identifier Indicator */}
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
                <div className="form-label-row">
                  <label htmlFor={passwordId} className="field-label">
                    Password
                  </label>
                  <Link href="/forgot-password" className="link-forgot">
                    Forgot password?
                  </Link>
                </div>

                <div className="input-wrapper">
                  <input
                    id={passwordId}
                    type={showPassword ? "text" : "password"}
                    className={`form-input ${passwordError ? "has-error" : ""}`}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError("");
                    }}
                    aria-describedby={passwordError ? passwordErrorId : undefined}
                    autoFocus
                    autoComplete="current-password"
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
                    <span>Authenticating…</span>
                  </>
                ) : (
                  <>
                    <span>Log in</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}

          {/* DIVIDER ROW */}
          <div className="divider-row">
            <span className="divider-text">or</span>
          </div>

          {/* SECONDARY SSO BUTTON */}
          {/* Note: Real SSO integration routes to your identity provider's SAML/OIDC host (e.g. WorkOS, Auth0, Azure AD) */}
          <Link href="/login/sso" className="btn-sso-outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2F5FDE" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Continue with SSO
          </Link>

          {/* CROSS LINK TO SIGNUP */}
          <p className="auth-cross-prompt">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="link-blue-bold">
              Sign up
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
