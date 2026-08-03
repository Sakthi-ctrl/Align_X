"use client";

import React, { useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/AuthShell";

export default function ForgotWorkspacePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <AuthShell
      heading="Find Your Workspace"
      subheading="Enter your work email to recover your partner workspace domain URL"
    >
      {submitted ? (
        <div style={{ background: "#ECFDF5", border: "1px solid #A7F3D0", padding: "20px", borderRadius: "12px", color: "#065F46", fontSize: "14px", lineHeight: "1.6" }}>
          <strong style={{ display: "block", marginBottom: "6px" }}>✓ Workspace lookup sent!</strong>
          If an account associated with <strong>{email}</strong> exists in AlignX ChannelOS, we have sent your workspace URL and login instructions to your inbox.
          <div style={{ marginTop: "20px" }}>
            <Link href="/login" className="link-blue-bold">
              ← Return to Login
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="recovery-email" className="field-label">
              Work Email Address
            </label>
            <input
              id="recovery-email"
              type="email"
              className={`form-input ${error ? "has-error" : ""}`}
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              autoFocus
            />
            {error && (
              <div className="inline-error" role="alert">
                {error}
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary-pill">
            <span>Send Workspace Lookup Email</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          <p className="auth-cross-prompt">
            Remembered your workspace?{" "}
            <Link href="/login" className="link-blue-bold">
              Log in
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
