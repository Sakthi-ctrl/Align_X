"use client";

import React, { useState } from "react";
import Link from "next/link";
import ChatWidget from "@/components/ChatWidget";
import "./signup.css";

// ---------------- TYPES & DATA DEFINITIONS ---------------- //

interface ModuleOption {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface RoleOption {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const MODULE_OPTIONS: ModuleOption[] = [
  {
    id: "partner-directory",
    label: "Partner Directory",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "deal-registration",
    label: "Deal Registration",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
    ),
  },
  {
    id: "rewards-gamification",
    label: "Rewards & Gamification",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </svg>
    ),
  },
  {
    id: "enablement-training",
    label: "Enablement & Training",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    id: "portfolio-catalog",
    label: "Portfolio Catalog",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "admin-security",
    label: "Platform Admin & Security",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

const ROLE_OPTIONS: RoleOption[] = [
  {
    id: "national-distributor",
    label: "National Distributor",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "reseller",
    label: "Reseller",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "system-integrator",
    label: "System Integrator",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: "alliance-partner",
    label: "Alliance Partner",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    id: "var",
    label: "Value Added Reseller (VAR)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </svg>
    ),
  },
  {
    id: "channel-sales",
    label: "Channel Sales / Partner Manager",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    id: "revops-it",
    label: "RevOps / IT",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    id: "executive-founder",
    label: "Executive / Founder",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    id: "other",
    label: "Other",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
];

export default function SignupPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 State: Multi-select modules
  const [selectedModules, setSelectedModules] = useState<string[]>([]);

  // Step 2 State: Single-select role
  const [selectedRole, setSelectedRole] = useState<string>("");

  // Step 3 State: Form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [signupSuccessData, setSignupSuccessData] = useState<{
    workspaceName: string;
    subdomain: string;
  } | null>(null);

  // --- Step 1 Handlers ---
  const toggleModule = (label: string) => {
    setSelectedModules((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  // --- Validation Helpers ---
  const isEmailValid = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  // --- Submit Handler ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    if (!firstName.trim() || !lastName.trim()) {
      setFormError("Please enter your First Name and Last Name.");
      return;
    }

    if (!email.trim() || !isEmailValid(email)) {
      setFormError("Please enter a valid work email address.");
      return;
    }

    if (!companyName.trim()) {
      setFormError("Please enter your Company Name.");
      return;
    }

    if (!password.trim() || password.trim().length < 6) {
      setFormError("Please create a password that is at least 6 characters long.");
      return;
    }

    // Default optional / unselected fields
    const effectiveJobTitle = jobTitle.trim() || "Channel Partner Admin";
    const effectiveRole = selectedRole || "Partner Admin";
    const effectiveModules = selectedModules.length > 0 ? selectedModules : ["Deal Registration"];

    setFormError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedModules: effectiveModules,
          partnerRole: effectiveRole,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          jobTitle: effectiveJobTitle,
          companyName: companyName.trim(),
          password: password.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        const userObj = {
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim(),
          company: companyName.trim(),
          workspaceUrl: data.data?.subdomain || `${companyName.toLowerCase().replace(/[^a-z0-9]/g, "")}.alignx.io`,
          isLoggedIn: true,
        };
        try {
          localStorage.setItem("alignx_user", JSON.stringify(userObj));
        } catch (e) {
          console.warn("Session storage error", e);
        }
        setSignupSuccessData({
          workspaceName: data.data?.workspaceName || `${companyName} ChannelOS`,
          subdomain: data.data?.subdomain || "partner.alignx.io",
        });
      } else {
        setFormError(data.message || "Failed to initialize workspace trial.");
      }
    } catch {
      setFormError("Network error. Please check your internet connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-root">
      {/* ---------------- LEFT PANEL (~42% Width) ---------------- */}
      <div className="signup-left-panel">
        <div className="signup-left-content">
          {/* Top Brand Header */}
          <div className="signup-brand-header">
            <Link href="/" className="signup-logo-link" aria-label="AlignX ChannelOS Home">
              <img
                src="/logo.png"
                alt="AlignX - Align · Accelerate · Scale"
                className="signup-logo-img"
              />
            </Link>
          </div>

          {/* Thin Progress Indicator under Logo */}
          <div className="signup-progress-bar" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={3}>
            <div
              className={`signup-progress-segment ${step >= 1 ? (step > 1 ? "completed" : "active") : ""}`}
              title="Step 1: Setup Intent"
            />
            <div
              className={`signup-progress-segment ${step >= 2 ? (step > 2 ? "completed" : "active") : ""}`}
              title="Step 2: Channel Role"
            />
            <div
              className={`signup-progress-segment ${step >= 3 ? "active" : ""}`}
              title="Step 3: Account Credentials"
            />
          </div>

          {/* ---------------- STEP 1: WHAT DO YOU WANT TO SET UP? ---------------- */}
          {step === 1 && (
            <div className="signup-step-container">
              <h1 className="signup-heading">Start your free trial</h1>
              <p className="signup-subheading">What do you want to set up first?</p>

              <div className="signup-grid-2col" role="group" aria-label="Select initial modules">
                {MODULE_OPTIONS.map((module) => {
                  const isSelected = selectedModules.includes(module.label);
                  return (
                    <button
                      key={module.id}
                      type="button"
                      className={`signup-card-module ${isSelected ? "selected" : ""}`}
                      onClick={() => toggleModule(module.label)}
                      aria-pressed={isSelected}
                      aria-label={`Select module: ${module.label}`}
                    >
                      <div className="signup-card-checkbox" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div className="signup-card-icon-box">{module.icon}</div>
                      <span className="signup-card-label">{module.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="signup-primary-btn"
                disabled={selectedModules.length === 0}
                onClick={() => setStep(2)}
              >
                <span>Next</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <div className="signup-subcaption">No credit card required.</div>

              <div className="signup-signin-prompt">
                Already have an account?{" "}
                <Link href="/login">Sign in</Link>
              </div>
            </div>
          )}

          {/* ---------------- STEP 2: WHAT'S YOUR ROLE IN THE CHANNEL? ---------------- */}
          {step === 2 && (
            <div className="signup-step-container">
              <div className="signup-header-row">
                <button
                  type="button"
                  className="signup-back-btn"
                  onClick={() => setStep(1)}
                  aria-label="Back to Step 1"
                  title="Back to Step 1"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </button>
                <h1 className="signup-heading">What&apos;s your role in the channel?</h1>
              </div>
              <p className="signup-subheading">Select the option that best describes your organization or role.</p>

              <div className="signup-grid-3col" role="radiogroup" aria-label="Select buyer or partner role">
                {ROLE_OPTIONS.map((role) => {
                  const isSelected = selectedRole === role.label;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      className={`signup-card-role ${isSelected ? "selected" : ""}`}
                      onClick={() => setSelectedRole(role.label)}
                      aria-checked={isSelected}
                      role="radio"
                      aria-label={`Select role: ${role.label}`}
                    >
                      <div className="signup-card-role-icon">{role.icon}</div>
                      <span className="signup-card-role-label">{role.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="signup-primary-btn"
                disabled={!selectedRole}
                onClick={() => setStep(3)}
              >
                <span>Next</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <div className="signup-subcaption">No credit card required.</div>

              <div className="signup-signin-prompt">
                Already have an account?{" "}
                <Link href="/login">Sign in</Link>
              </div>
            </div>
          )}

          {/* ---------------- STEP 3: CREATE YOUR ACCOUNT ---------------- */}
          {step === 3 && (
            <div className="signup-step-container">
              {signupSuccessData ? (
                /* Inline Success State */
                <div className="signup-success-card">
                  <div className="signup-success-badge">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h2 className="signup-success-title">You&apos;re in!</h2>
                  <p className="signup-success-text">
                    Check your email (<strong>{email}</strong>) to verify your account and access your new partner workspace.
                  </p>

                  <div className="signup-success-summary">
                    <div className="signup-summary-item">
                      <span>Workspace:</span>
                      <strong>{signupSuccessData.workspaceName}</strong>
                    </div>
                    <div className="signup-summary-item">
                      <span>URL:</span>
                      <strong>{signupSuccessData.subdomain}</strong>
                    </div>
                    <div className="signup-summary-item">
                      <span>Role:</span>
                      <strong>{selectedRole}</strong>
                    </div>
                    <div className="signup-summary-item">
                      <span>Modules ({selectedModules.length}):</span>
                      <strong>{selectedModules.join(", ")}</strong>
                    </div>
                  </div>

                  <Link href="/login" className="signup-primary-btn" style={{ marginTop: "20px" }}>
                    Proceed to Login →
                  </Link>
                </div>
              ) : (
                /* Account Details Form */
                <form onSubmit={handleSubmit} noValidate>
                  <div className="signup-header-row">
                    <button
                      type="button"
                      className="signup-back-btn"
                      onClick={() => setStep(2)}
                      aria-label="Back to Step 2"
                      title="Back to Step 2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                      </svg>
                    </button>
                    <h1 className="signup-heading">Start Free Trial</h1>
                  </div>
                  <p className="signup-subheading">Enter your details to generate your partner workspace.</p>

                  {formError && (
                    <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626", padding: "10px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 600, marginBottom: "14px" }} role="alert">
                      ⚠ {formError}
                    </div>
                  )}

                  <div className="signup-form-grid">
                    {/* First Name */}
                    <div className="signup-form-group">
                      <label htmlFor="firstName" className="signup-field-label">
                        First Name <span>*</span>
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        className="signup-input"
                        placeholder="Alex"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        autoFocus
                      />
                    </div>

                    {/* Last Name */}
                    <div className="signup-form-group">
                      <label htmlFor="lastName" className="signup-field-label">
                        Last Name <span>*</span>
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        className="signup-input"
                        placeholder="Morgan"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>

                    {/* Work Email */}
                    <div className="signup-form-group">
                      <label htmlFor="email" className="signup-field-label">
                        Work Email <span>*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        className="signup-input"
                        placeholder="alex@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    {/* Job Title */}
                    <div className="signup-form-group">
                      <label htmlFor="jobTitle" className="signup-field-label">
                        Job Title <span>*</span>
                      </label>
                      <input
                        id="jobTitle"
                        type="text"
                        className="signup-input"
                        placeholder="VP of Channel Sales"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        required
                      />
                    </div>

                    {/* Company Name (5th Field, Full Width) */}
                    <div className="signup-form-group signup-field-full">
                      <label htmlFor="companyName" className="signup-field-label">
                        Company Name <span>*</span>
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        className="signup-input"
                        placeholder="Acme Global Technologies"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                      />
                    </div>

                    {/* Create Password (6th Field, Full Width) */}
                    <div className="signup-form-group signup-field-full">
                      <label htmlFor="signupPassword" className="signup-field-label">
                        Create Password <span>*</span>
                      </label>
                      <div style={{ position: "relative", width: "100%" }}>
                        <input
                          id="signupPassword"
                          type={showPassword ? "text" : "password"}
                          className="signup-input"
                          placeholder="At least 6 characters (e.g. ••••••••••••)"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          style={{ paddingRight: "44px" }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          title={showPassword ? "Hide password" : "Show password"}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          style={{
                            position: "absolute",
                            right: "14px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "#5B6478",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "4px",
                          }}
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
                    </div>
                  </div>

                  <p className="signup-fineprint">
                    By signing up, you agree to our{" "}
                    <Link href="/terms">Terms</Link>,{" "}
                    <Link href="/privacy">Privacy Policy</Link>, and{" "}
                    <Link href="/gdpr">GDPR</Link>.
                  </p>

                  <button
                    type="submit"
                    className="signup-primary-btn"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <svg className="signup-btn-spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="12" cy="12" r="10" strokeDasharray="32" strokeDashoffset="10" />
                        </svg>
                        <span>Creating your workspace…</span>
                      </>
                    ) : (
                      <>
                        <span>Start Free Trial</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </>
                    )}
                  </button>

                  <div className="signup-subcaption">No credit card required.</div>

                  <div className="signup-signin-prompt">
                    Already have an account?{" "}
                    <Link href="/login">Sign in</Link>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ---------------- RIGHT PANEL (~58% Width, Hidden <1024px) ---------------- */}
      <div className="signup-right-panel" aria-hidden="true">
        <div className={`signup-preview-container ${step === 1 ? "step-1-dimmed" : "step-active"}`}>
          <div className="signup-preview-card">
            <div className="signup-preview-header">
              <div className="signup-preview-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2F5FDE" strokeWidth="2.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                <span>AlignX ChannelOS</span>
              </div>
              <span className="signup-preview-tag">
                {step === 1 ? "Custom Workspace Preview" : `${selectedRole || "Executive"} Suite`}
              </span>
            </div>

            <div className="signup-preview-body">
              <img
                src="/action-dashboard.png"
                alt="AlignX ChannelOS Platform Dashboard"
                className="signup-preview-img"
              />
            </div>
          </div>

          <div className="signup-preview-caption">
            <h3>One platform for your entire channel network</h3>
            <p>
              {selectedModules.length > 0
                ? `Customizing your workspace with: ${selectedModules.join(" • ")}`
                : "Real-time deal registration, partner tiers, and automated spiff payouts."}
            </p>
          </div>
        </div>

        {/* Persistent Chat Widget in Right Panel (Steps 2-3) */}
        <ChatWidget />
      </div>
    </div>
  );
}
