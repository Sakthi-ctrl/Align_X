"use client";

import React, { useState, useEffect, useId, useRef } from "react";
import Link from "next/link";
import "./login.css";

/**
 * AUTH BACKEND INTEGRATION SCAFFOLD:
 * In a production Next.js application, replace this client-side state machine with your
 * authentication provider of choice (e.g. NextAuth.js / Auth.js, Clerk, Auth0, or a custom REST route).
 *
 * EXPECTED REQUEST / RESPONSE SHAPE:
 * Step 1: POST /api/auth/check-email { email: string } -> { exists: boolean, ssoEnabled: boolean }
 * Step 2: POST /api/auth/login { email: string, password: string } -> { success: boolean, token: string, user: Object }
 *
 * SUCCESS REDIRECT:
 * router.push("/dashboard");
 */

interface CarouselSlide {
  badge: string;
  title: string;
  description: string;
  mockupType: "deal" | "partner" | "rewards";
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    badge: "NEW",
    title: "Deal registration, reimagined",
    description:
      "Register a deal in seconds and track it from Discovery to Delivered & Invoiced, in the view your team already thinks in.",
    mockupType: "deal",
  },
  {
    badge: "INSIGHTS",
    title: "Partner health, at a glance",
    description:
      "See every partner's tier, region, and revenue attainment in one live dashboard.",
    mockupType: "partner",
  },
  {
    badge: "GAMIFICATION",
    title: "Rewards that drive engagement",
    description:
      "Points, badges, and leaderboards tied directly to real pipeline milestones.",
    mockupType: "rewards",
  },
];

export default function LoginPage() {
  // Accessibility Form Field IDs
  const emailId = useId();
  const passwordId = useId();
  const emailErrorId = useId();
  const passwordErrorId = useId();

  // Step state: 1 = Email, 2 = Password
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Validation & Loading States
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Carousel State
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-advance carousel every 7 seconds (pauses on hover)
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const validateEmail = (e: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setEmailError("Work email address is required.");
      return;
    }
    if (!validateEmail(email.trim())) {
      setEmailError("Please enter a valid work email address (e.g. alex@company.com).");
      return;
    }
    setEmailError("");
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setPasswordError("Password is required.");
      return;
    }
    setPasswordError("");
    setIsLoading(true);

    // Simulate backend authentication request
    setTimeout(() => {
      setIsLoading(false);
      alert(`Authenticated successfully as ${email}! Redirecting to dashboard...`);
    }, 1200);
  };

  const currentSlide = CAROUSEL_SLIDES[activeSlide];

  return (
    <main className="login-root">
      {/* MOBILE CONDENSED TOP BANNER (<1024px) */}
      <div className="mobile-banner-strip">
        <span className="mobile-banner-badge">NEW</span>
        <span>{currentSlide.title}</span>
        <Link href="/request-demo" className="mobile-banner-link">
          Learn more →
        </Link>
      </div>

      <div className="login-split-container">
        {/* LEFT COLUMN (Form Area, ~45% Width) */}
        <div className="login-left-col">
          {/* Brand Header */}
          <div className="login-brand-header">
            <Link href="/" className="login-logo-link">
              <img src="/logo.png" alt="AlignX Logo" className="login-logo-img" />
            </Link>
          </div>

          {/* Login Form Box */}
          <div className="login-form-box">
            <h1 className="login-heading">Welcome to AlignX ChannelOS</h1>
            <p className="login-subheading">Login to your account</p>

            {step === 1 ? (
              /* STEP 1: EMAIL ENTRY */
              <form onSubmit={handleStep1Submit} noValidate>
                <div className="form-group">
                  <div className="form-label-row">
                    <label htmlFor={emailId} className="field-label">
                      Organization or Work Email *
                    </label>
                    <Link href="/forgot-org" className="link-forgot">
                      Forgot org name?
                    </Link>
                  </div>

                  <input
                    id={emailId}
                    type="email"
                    className={`form-input ${emailError ? "has-error" : ""}`}
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    aria-describedby={emailError ? emailErrorId : undefined}
                    autoFocus
                  />
                  {emailError && (
                    <div id={emailErrorId} className="inline-error" role="alert">
                      {emailError}
                    </div>
                  )}
                </div>

                <button type="submit" className="btn-login-primary">
                  Continue with Password →
                </button>
              </form>
            ) : (
              /* STEP 2: PASSWORD ENTRY */
              <form onSubmit={handleStep2Submit} noValidate>
                {/* Email Badge & Edit Trigger */}
                <div className="step-2-email-badge">
                  <span className="user-email-text">{email}</span>
                  <button
                    type="button"
                    className="btn-change-email"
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
                      Password *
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
                      {passwordError}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-login-primary"
                  disabled={isLoading}
                >
                  {isLoading ? "Authenticating…" : "Log in →"}
                </button>
              </form>
            )}

            {/* DIVIDER ROW */}
            <div className="divider-row">
              <span className="divider-text">or</span>
            </div>

            {/* SECONDARY SSO BUTTON */}
            <Link href="/login/sso" className="btn-sso-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2f5fde" strokeWidth="2.2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Continue with Enterprise SSO
            </Link>

            {/* FOOTER SIGNUP PROMPT */}
            <p className="login-footer-note">
              Don&apos;t have an account?{" "}
              <Link href="/request-demo" className="link-demo">
                Book a demo
              </Link>
            </p>
          </div>

          {/* Bottom Copyright */}
          <div className="login-bottom-copyright">
            © 2026 AlignX ChannelOS. All Rights Reserved.
          </div>
        </div>

        {/* RIGHT COLUMN (Soft Gradient & Interactive Mockup Carousel, ~55% Width) */}
        <div
          className="login-right-col"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="carousel-content-box">
            <span className="carousel-eyebrow">{currentSlide.badge}</span>
            <h2 className="carousel-title">{currentSlide.title}</h2>
            <p className="carousel-desc">{currentSlide.description}</p>

            {/* Floating White UI Mockup Card */}
            <div className="mockup-card-frame">
              {currentSlide.mockupType === "deal" && (
                <div>
                  <div className="mockup-header">
                    <span className="mockup-title">Register Deal — Enterprise Tier</span>
                    <span className="mockup-status-tag">Draft</span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Stage:</span>
                    <span className="mockup-val">Discovery &amp; Evaluation</span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Partner:</span>
                    <span className="mockup-val">Redington Global</span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Est. Deal Value:</span>
                    <span className="mockup-val" style={{ color: "#2f5fde" }}>
                      $245,000 ARR
                    </span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Est. Close Date:</span>
                    <span className="mockup-val">Aug 28, 2026</span>
                  </div>
                </div>
              )}

              {currentSlide.mockupType === "partner" && (
                <div>
                  <div className="mockup-header">
                    <span className="mockup-title">Partner Health &amp; Attainment</span>
                    <span className="mockup-status-tag" style={{ background: "#eaf0ff", color: "#2f5fde" }}>
                      Q3 Active
                    </span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Gold Tier Status:</span>
                    <span className="mockup-val">120% Target Achieved</span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Active Pipeline:</span>
                    <span className="mockup-val" style={{ color: "#2f5fde" }}>
                      $1.8M ARR (14 Deals)
                    </span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Certifications:</span>
                    <span className="mockup-val">8 Sales Architects</span>
                  </div>
                </div>
              )}

              {currentSlide.mockupType === "rewards" && (
                <div>
                  <div className="mockup-header">
                    <span className="mockup-title">Rewards &amp; Spiff Payouts</span>
                    <span className="mockup-status-tag" style={{ background: "#fef3c7", color: "#d97706" }}>
                      Top Performer
                    </span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Quarterly Rebate Earned:</span>
                    <span className="mockup-val" style={{ color: "#10b981" }}>
                      +$18,500
                    </span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">MDF Claims Approved:</span>
                    <span className="mockup-val">3 Campaigns ($45,000)</span>
                  </div>
                  <div className="mockup-row">
                    <span className="mockup-lbl">Leaderboard Rank:</span>
                    <span className="mockup-val">#1 Global Channel</span>
                  </div>
                </div>
              )}
            </div>

            {/* Slide Navigation Dots */}
            <div className="carousel-indicators">
              {CAROUSEL_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`dot-btn ${activeSlide === idx ? "active" : ""}`}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
