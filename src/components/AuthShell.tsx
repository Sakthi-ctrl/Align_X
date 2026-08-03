"use client";

import React, { useState, useEffect, ReactNode } from "react";
import Link from "next/link";
import "../app/login/login.css";

interface FeatureVariant {
  eyebrow: string;
  headline: string;
  description: string;
  type: "intelligence" | "deals" | "rewards";
}

const FEATURE_VARIANTS: FeatureVariant[] = [
  {
    eyebrow: "NEW",
    headline: "Real-Time Partner Intelligence",
    description:
      "See total pipeline, revenue, and partner health the moment they change — no more waiting on a weekly export.",
    type: "intelligence",
  },
  {
    eyebrow: "NEW",
    headline: "Deal Registration, Simplified",
    description:
      "Register deals in seconds and track progress from Discovery to Negotiation in the visual pipeline your team loves.",
    type: "deals",
  },
  {
    eyebrow: "NEW",
    headline: "Gamified Partner Rewards",
    description:
      "Automate spiffs, rebates, and leaderboard badges tied directly to real pipeline and revenue milestones.",
    type: "rewards",
  },
];

interface AuthShellProps {
  heading: string;
  subheading: string;
  children: ReactNode;
}

export default function AuthShell({ heading, subheading, children }: AuthShellProps) {
  const [activeVariant, setActiveVariant] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-advance carousel every 6 seconds (pauses on hover)
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveVariant((prev) => (prev + 1) % FEATURE_VARIANTS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const currentFeature = FEATURE_VARIANTS[activeVariant];

  return (
    <main className="auth-root">
      {/* THIN TOP BAR - 4px solid bar in brand navy across very top of viewport */}
      <div className="top-navy-bar" aria-hidden="true" />

      {/* MOBILE TOP BANNER (<1024px) */}
      <div className="mobile-banner-strip">
        <span className="mobile-banner-badge">{currentFeature.eyebrow}</span>
        <span className="mobile-banner-text">{currentFeature.headline}</span>
        <Link href="/request-demo" className="mobile-banner-link">
          Learn more →
        </Link>
      </div>

      <div className="auth-split-container">
        {/* LEFT COLUMN (White background, ~40% width on desktop, centered content, max-width ~420px) */}
        <div className="auth-left-col">
          {/* Top Logo */}
          <div className="auth-brand-header">
            <Link href="/" className="auth-logo-link" aria-label="AlignX ChannelOS Home">
              <img src="/logo.png" alt="AlignX - Align · Accelerate · Scale" className="auth-logo-img" style={{ height: "56px", width: "auto" }} />
            </Link>
          </div>

          {/* Form Area */}
          <div className="auth-form-box">
            <h1 className="auth-heading">{heading}</h1>
            <p className="auth-subheading">{subheading}</p>

            {children}
          </div>

          {/* Footer Security Micro-text */}
          <div className="auth-footer-security">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>Protected by enterprise-grade security — MFA &amp; SSO available</span>
          </div>
        </div>

        {/* RIGHT COLUMN (~60% width, soft gradient background, hidden on mobile <1024px) */}
        <div
          className="auth-right-col"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="showcase-content-box">
            {/* Pill-shaped Eyebrow Tag */}
            <div className="eyebrow-tag">
              <span className="eyebrow-badge">{currentFeature.eyebrow}</span>
              <span className="eyebrow-text">AlignX Platform Release</span>
            </div>

            {/* Large Headline */}
            <h2 className="showcase-headline">{currentFeature.headline}</h2>

            {/* 2-Sentence Description */}
            <p className="showcase-desc">{currentFeature.description}</p>

            {/* Showcase Visual Area */}
            <div className="showcase-card-wrapper">
              {/* Diagonal Accent Mark near top-left of floating card */}
              <div className="card-diagonal-accent" aria-hidden="true">
                /
              </div>

              {/* FLOATING PREVIEW CARD 1: Executive Dashboard Stats */}
              {currentFeature.type === "intelligence" && (
                <div className="floating-preview-card">
                  <div className="card-header-row">
                    <div>
                      <span className="card-title">Executive Dashboard</span>
                      <span className="card-subtitle">Live Partner Health</span>
                    </div>
                    <span className="card-live-pill">
                      <span className="pulse-dot" /> Live
                    </span>
                  </div>

                  <div className="stat-rows-container">
                    {/* Stat Row 1 */}
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-blue">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                          </svg>
                        </div>
                        <span className="stat-label">Total Pipeline</span>
                      </div>
                      <span className="stat-value">$6.7M</span>
                    </div>

                    {/* Stat Row 2 */}
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-emerald">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </div>
                        <span className="stat-label">Active Partners</span>
                      </div>
                      <span className="stat-value">12</span>
                    </div>

                    {/* Stat Row 3 */}
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-purple">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                            <polyline points="17 6 23 6 23 12" />
                          </svg>
                        </div>
                        <span className="stat-label">YTD Revenue</span>
                      </div>
                      <span className="stat-value">$180K</span>
                    </div>

                    {/* Stat Row 4 */}
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-amber">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                          </svg>
                        </div>
                        <span className="stat-label">Deal Win Rate</span>
                      </div>
                      <span className="stat-value">68%</span>
                    </div>
                  </div>
                </div>
              )}

              {/* FLOATING PREVIEW CARD 2: Deal Registration Kanban */}
              {currentFeature.type === "deals" && (
                <div className="floating-preview-card">
                  <div className="card-header-row">
                    <div>
                      <span className="card-title">Deal Pipeline</span>
                      <span className="card-subtitle">Q3 Enterprise Registrations</span>
                    </div>
                    <span className="card-live-pill" style={{ background: "#EAF0FF", color: "#2F5FDE" }}>
                      14 Active
                    </span>
                  </div>

                  <div className="kanban-mock-columns">
                    <div className="kanban-col">
                      <span className="kanban-head">Discovery ($245K)</span>
                      <div className="kanban-card">
                        <div className="kanban-card-title">Acme Cloud Migration</div>
                        <div className="kanban-card-meta">Gold Partner • $120k</div>
                      </div>
                    </div>
                    <div className="kanban-col">
                      <span className="kanban-head">Proposal ($180K)</span>
                      <div className="kanban-card highlighted">
                        <div className="kanban-card-title">Nexus AI Deployment</div>
                        <div className="kanban-card-meta">Redington • $180k</div>
                      </div>
                    </div>
                    <div className="kanban-col">
                      <span className="kanban-head">Closing ($520K)</span>
                      <div className="kanban-card">
                        <div className="kanban-card-title">Global Bank Security</div>
                        <div className="kanban-card-meta">Jacoby &amp; Co • $520k</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FLOATING PREVIEW CARD 3: Gamified Partner Rewards */}
              {currentFeature.type === "rewards" && (
                <div className="floating-preview-card">
                  <div className="card-header-row">
                    <div>
                      <span className="card-title">Partner Spiffs &amp; Rewards</span>
                      <span className="card-subtitle">Gamified Leaderboard</span>
                    </div>
                    <span className="card-live-pill" style={{ background: "#FEF3C7", color: "#D97706" }}>
                      Top 1% Rank
                    </span>
                  </div>

                  <div className="stat-rows-container">
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-amber">★</div>
                        <span className="stat-label">Quarterly Rebate Payout</span>
                      </div>
                      <span className="stat-value" style={{ color: "#10B981" }}>+$18,500</span>
                    </div>
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-blue">🏆</div>
                        <span className="stat-label">Global Leaderboard Rank</span>
                      </div>
                      <span className="stat-value">#1 Channel</span>
                    </div>
                    <div className="stat-row">
                      <div className="stat-left">
                        <div className="stat-icon-square icon-purple">⚡</div>
                        <span className="stat-label">Certified Architects</span>
                      </div>
                      <span className="stat-value">8 Qualified</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Carousel Navigation Indicators */}
            <div className="carousel-indicators">
              {FEATURE_VARIANTS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`dot-btn ${activeVariant === idx ? "active" : ""}`}
                  onClick={() => setActiveVariant(idx)}
                  aria-label={`Show feature slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
