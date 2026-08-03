"use client";

import { useState, useEffect, ReactNode } from "react";

type ChipType = "Spreadsheets" | "Shared Drives" | "Email Threads" | "Generic CRM" | "Others";
type TagType = "Deal Registration" | "Partner Tiers" | "Rewards & Payouts" | "Enablement" | "Analytics";

interface NodeItem {
  text: string;
  icon: ReactNode;
}

interface MigrationTab {
  chipIcon: ReactNode;
  nodes: NodeItem[];
  title: string;
  subtitle: string;
  metrics: string;
}

const MIGRATION_DATA: Record<ChipType, MigrationTab> = {
  "Spreadsheets": {
    chipIcon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
        <line x1="3" y1="9" x2="21" y2="9"/>
        <line x1="3" y1="15" x2="21" y2="15"/>
        <line x1="9" y1="3" x2="9" y2="21"/>
        <line x1="15" y1="3" x2="15" y2="21"/>
      </svg>
    ),
    nodes: [
      {
        text: "Partner Sheets",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="8" y1="13" x2="16" y2="13"/>
            <line x1="8" y1="17" x2="16" y2="17"/>
          </svg>
        ),
      },
      {
        text: "Deal Trackers",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        ),
      },
      {
        text: "Commission Master",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="16"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
        ),
      },
    ],
    title: "Unified Pipeline Sync",
    subtitle: "Real-time automated sync across 100% of deal data",
    metrics: "100% Data Reconciled",
  },
  "Shared Drives": {
    chipIcon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    nodes: [
      {
        text: "Partner Contracts",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <path d="M12 18v-6"/>
            <path d="M9 15l3 3 3-3"/>
          </svg>
        ),
      },
      {
        text: "MDF Assets",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
        ),
      },
      {
        text: "Certifications",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="7"/>
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
          </svg>
        ),
      },
    ],
    title: "Central Document Vault",
    subtitle: "Instant permissioned partner repository & collateral",
    metrics: "Secure Access Granted",
  },
  "Email Threads": {
    chipIcon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    nodes: [
      {
        text: "Deal Reg Emails",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        ),
      },
      {
        text: "Discount Requests",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
            <line x1="7" y1="7" x2="7.01" y2="7"/>
          </svg>
        ),
      },
      {
        text: "Tier Upgrade Reqs",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
        ),
      },
    ],
    title: "Automated Workflows",
    subtitle: "Eliminate inbox bottlenecks & manual approvals",
    metrics: "Zero Inbox Delay",
  },
  "Generic CRM": {
    chipIcon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M21 19c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <line x1="3" y1="5" x2="3" y2="19"/>
        <line x1="21" y1="5" x2="21" y2="19"/>
      </svg>
    ),
    nodes: [
      {
        text: "Unsynced Leads",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="8.5" cy="7" r="4"/>
            <line x1="20" y1="8" x2="20" y2="14"/>
            <line x1="17" y1="11" x2="23" y2="11"/>
          </svg>
        ),
      },
      {
        text: "Custom Objects",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
            <line x1="12" y1="22.08" x2="12" y2="12"/>
          </svg>
        ),
      },
      {
        text: "Manual CSV Exports",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        ),
      },
    ],
    title: "Bi-Directional CRM Sync",
    subtitle: "Connect Salesforce, HubSpot & Dynamics seamlessly",
    metrics: "Bi-Directional Active",
  },
  "Others": {
    chipIcon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
    nodes: [
      {
        text: "Legacy Portals",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        ),
      },
      {
        text: "Messaging Groups",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        ),
      },
      {
        text: "Ad-hoc Forms",
        icon: (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        ),
      },
    ],
    title: "Single Source of Truth",
    subtitle: "One platform for partners, sales & executives",
    metrics: "Unified Channel Engine",
  },
};

const PROMPT_BRIEFS: Record<TagType, string> = {
  "Deal Registration": "Automate deal registration, anti-collision rules, and regional manager approvals in real time.",
  "Partner Tiers": "Configure Silver, Gold, Platinum partner tiers with automatic volume-based tiering & threshold rules.",
  "Rewards & Payouts": "Enable points, badges, spiffs, and direct automated MDF claim payouts to top channel partners.",
  "Enablement": "Track partner sales readiness scores, LMS course completions, and pitch deck downloads.",
  "Analytics": "Live executive dashboard for pipeline velocity, partner health scorecards, and win-rate visibility.",
};

export default function Home() {
  const [activeChip, setActiveChip] = useState<ChipType>("Spreadsheets");
  const [activeTag, setActiveTag] = useState<TagType>("Deal Registration");
  const [activeTeamCard, setActiveTeamCard] = useState<number | null>(null);
  const [promptInput, setPromptInput] = useState<string>(
    "Tell us what you manage — deal registration, partner tiers, rewards…"
  );
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // User Profile Session State
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    company: string;
    workspaceUrl: string;
    isLoggedIn: boolean;
  } | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("alignx_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && (parsed.isLoggedIn || parsed.name || parsed.email)) {
          setCurrentUser(parsed);
        }
      }
    } catch (e) {
      console.warn("Error reading user session", e);
    }
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("alignx_user");
    } catch (e) {
      console.warn("Logout error", e);
    }
    setCurrentUser(null);
  };

  const getInitials = (name?: string) => {
    if (!name) return "AX";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Close mobile drawer on Escape key press or screen resize
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleTagClick = (tag: TagType) => {
    setActiveTag(tag);
    setPromptInput(PROMPT_BRIEFS[tag]);
  };

  return (
    <main>
      {/* ---------------- NAV ---------------- */}
      <header className="nav">
        <div className="nav-inner">
          <a href="#" className="logo">
            <img src="/logo.png" alt="AlignX - Align · Accelerate · Scale" className="logo-img" />
          </a>
          <nav className="links">
            <a href="#features">
              Platform <span className="arrow">▾</span>
            </a>
            <a href="#teams">
              Solutions <span className="arrow">▾</span>
            </a>
            <a href="#security">Security &amp; Admin</a>
            <a href="#">
              Resources <span className="arrow">▾</span>
            </a>
            <a href="#">Pricing</a>
          </nav>
          <div className="nav-right">
            {currentUser ? (
              <div className="user-profile-bar" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  className="user-profile-badge"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    background: "rgba(47, 95, 222, 0.08)",
                    border: "1px solid rgba(47, 95, 222, 0.2)",
                    padding: "6px 14px",
                    borderRadius: "999px",
                  }}
                >
                  <div
                    className="avatar-circle"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #2F5FDE 0%, #10B981 100%)",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {getInitials(currentUser.name)}
                  </div>
                  <div className="user-text-info" style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#101C36", lineHeight: 1.2 }}>
                      {currentUser.name}
                    </span>
                    <span style={{ fontSize: "11px", color: "#5B6478", lineHeight: 1.2 }}>
                      {currentUser.company || currentUser.workspaceUrl}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-outline"
                  style={{ padding: "8px 16px", fontSize: "13px", borderRadius: "999px", cursor: "pointer" }}
                  title="Log out of partner workspace"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <>
                <a className="btn btn-outline" href="/login">
                  Login
                </a>
                <a className="btn btn-outline" href="/request-demo">
                  Book a Demo
                </a>
                <a className="btn btn-primary" href="/signup">
                  Start Free Trial
                </a>
              </>
            )}

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              className={`mobile-menu-btn ${isMobileMenuOpen ? "open" : ""}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      <div
        className={`mobile-nav-overlay ${isMobileMenuOpen ? "open" : ""}`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <aside className={`mobile-nav-drawer ${isMobileMenuOpen ? "open" : ""}`} aria-label="Mobile Navigation">
        <div>
          <div className="mobile-drawer-header">
            <a href="#" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
              <img src="/logo.png" alt="AlignX" className="logo-img" style={{ height: "42px" }} />
            </a>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close Navigation"
            >
              ✕
            </button>
          </div>
          <nav className="mobile-nav-links">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>
              <span>Platform</span>
              <span style={{ opacity: 0.5 }}>→</span>
            </a>
            <a href="#teams" onClick={() => setIsMobileMenuOpen(false)}>
              <span>Solutions</span>
              <span style={{ opacity: 0.5 }}>→</span>
            </a>
            <a href="#security" onClick={() => setIsMobileMenuOpen(false)}>
              <span>Security &amp; Admin</span>
              <span style={{ opacity: 0.5 }}>→</span>
            </a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)}>
              <span>Resources</span>
              <span style={{ opacity: 0.5 }}>→</span>
            </a>
            <a href="#" onClick={() => setIsMobileMenuOpen(false)}>
              <span>Pricing</span>
              <span style={{ opacity: 0.5 }}>→</span>
            </a>
          </nav>
        </div>

        <div className="mobile-drawer-cta">
          {currentUser ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px",
                  background: "#EAF0FF",
                  borderRadius: "12px",
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #2F5FDE 0%, #10B981 100%)",
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "13px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {getInitials(currentUser.name)}
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: 700, fontSize: "14px", color: "#101C36" }}>{currentUser.name}</div>
                  <div style={{ fontSize: "12px", color: "#5B6478" }}>{currentUser.company || currentUser.workspaceUrl}</div>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                style={{ width: "100%", justifyContent: "center" }}
              >
                Log Out
              </button>
            </div>
          ) : (
            <>
              <a className="btn btn-outline" href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                Login to Workspace
              </a>
              <a className="btn btn-outline" href="/request-demo" onClick={() => setIsMobileMenuOpen(false)}>
                Book a Demo
              </a>
              <a className="btn btn-primary" href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                Start Free Trial →
              </a>
            </>
          )}
        </div>
      </aside>

      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="badge-pill">
            <span className="dot"></span> Built for Distributors, Resellers
            &amp; System Integrators · Multi-Tenant · Enterprise-Ready
          </div>
          <h1>
            Partner Relationship Management, where{" "}
            <span>Channel Teams &amp; Partners</span> work as one
          </h1>
          <p className="sub">
            One platform to align your partners, accelerate deal registration,
            and scale revenue — from onboarding to payout, in a single source of
            truth.
          </p>
          <div className="hero-ctas">
            <a
              className="play-btn"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsVideoModalOpen(true);
              }}
            >
              <span className="circle">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>{" "}
              Watch 2-min demo
            </a>
          </div>
          <div className="req-box">
            <div className="req-input">{promptInput}</div>
            <div className="req-row">
              <span>Type a brief, or pick a use case below</span>
              <a
                className="btn btn-dark"
                href="#"
                style={{ padding: "9px 16px", fontSize: "13px" }}
              >
                Get Started →
              </a>
            </div>
            <div className="pill-row">
              {(Object.keys(PROMPT_BRIEFS) as TagType[]).map((tag) => (
                <span
                  key={tag}
                  className={`tag ${activeTag === tag ? "active-tag" : ""}`}
                  onClick={() => handleTagClick(tag)}
                >
                  <i></i>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRUST LOGOS ---------------- */}
      {/* ---------------- TRUST LOGOS MARQUEE ---------------- */}
      <section className="trust">
        <div className="wrap">
          <p>
            Trusted by distributors and system integrators managing multi-million
            dollar pipelines
          </p>
          <div className="logo-marquee-track">
            <div className="logo-marquee-content">
              <img src="/trust-redington.png" alt="Redington" className="trust-logo" />
              <img src="/trust-eand.png" alt="e& enterprise" className="trust-logo" />
              <img src="/trust-jacoby.png" alt="The Jacoby Group" className="trust-logo" />
              <img src="/trust-maxbyte.png" alt="Maxbyte" className="trust-logo" />

              {/* Duplicated for smooth infinite loop marquee */}
              <img src="/trust-redington.png" alt="Redington" className="trust-logo" />
              <img src="/trust-eand.png" alt="e& enterprise" className="trust-logo" />
              <img src="/trust-jacoby.png" alt="The Jacoby Group" className="trust-logo" />
              <img src="/trust-maxbyte.png" alt="Maxbyte" className="trust-logo" />

              <img src="/trust-redington.png" alt="Redington" className="trust-logo" />
              <img src="/trust-eand.png" alt="e& enterprise" className="trust-logo" />
              <img src="/trust-jacoby.png" alt="The Jacoby Group" className="trust-logo" />
              <img src="/trust-maxbyte.png" alt="Maxbyte" className="trust-logo" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- MIGRATE STRIP (INTERACTIVE & ANIMATED) ---------------- */}
      <section className="migrate">
        <div className="wrap">
          <h2>
            <span>Replace</span> the spreadsheet. Align faster.
          </h2>
          <p>
            Most channel programs were built on tools that were never meant to
            track partners, deals, and payouts together. Bring it all into one
            system that's ready for what's next.
          </p>
          <div className="chip-row">
            {(Object.keys(MIGRATION_DATA) as ChipType[]).map((chip) => (
              <span
                key={chip}
                className={`chip ${activeChip === chip ? "active" : ""}`}
                onClick={() => setActiveChip(chip)}
              >
                <span className="chip-ico">{MIGRATION_DATA[chip].chipIcon}</span>
                {chip}
              </span>
            ))}
          </div>

          <div className="flow">
            <div className="flow-col">
              {MIGRATION_DATA[activeChip].nodes.map((nodeItem, idx) => (
                <div key={idx} className="flow-node active-node">
                  <span className="flow-node-ico">{nodeItem.icon}</span>
                  {nodeItem.text}
                </div>
              ))}
            </div>

            {/* Flow Connection Lines (Left: Nodes -> AX for Desktop) */}
            <div className="flow-lines-left">
              <svg width="90" height="196" viewBox="0 0 90 196" fill="none">
                <defs>
                  <linearGradient id="bluePulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2F5FDE" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#5B82EC" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#2F5FDE" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path d="M 0 28 C 45 28, 45 98, 90 98" stroke="url(#bluePulseGrad)" strokeWidth="3" strokeDasharray="6 4" className="flow-dash-anim" />
                <path d="M 0 98 L 90 98" stroke="url(#bluePulseGrad)" strokeWidth="3" strokeDasharray="6 4" className="flow-dash-anim" />
                <path d="M 0 168 C 45 168, 45 98, 90 98" stroke="url(#bluePulseGrad)" strokeWidth="3" strokeDasharray="6 4" className="flow-dash-anim" />
              </svg>
            </div>

            {/* Mobile Vertical Flow Arrow 1 */}
            <div className="flow-mobile-connector" aria-hidden="true">
              <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
                <path d="M12 2V26M12 26L5 19M12 26L19 19" stroke="#2F5FDE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            <div className="flow-center">
              <div className="flow-center-inner">
                <img src="/logo.png" alt="AlignX Logo" className="flow-center-logo" />
              </div>
            </div>

            {/* Mobile Vertical Flow Arrow 2 */}
            <div className="flow-mobile-connector" aria-hidden="true">
              <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
                <path d="M12 2V26M12 26L5 19M12 26L19 19" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Flow Connection Lines (Right: AX -> Output Card for Desktop) */}
            <div className="flow-lines-right">
              <svg width="80" height="196" viewBox="0 0 80 196" fill="none">
                <defs>
                  <linearGradient id="greenPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2F5FDE" stopOpacity="1" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <path d="M 0 98 L 80 98" stroke="url(#greenPulseGrad)" strokeWidth="3.5" strokeDasharray="6 4" className="flow-dash-anim" />
                <circle cx="40" cy="98" r="5" fill="#10B981" className="flow-pulse-particle" />
              </svg>
            </div>

            <div className="flow-out">
              <div className="flow-out-status">
                <span className="live-dot"></span>
                {MIGRATION_DATA[activeChip].metrics}
              </div>
              <div className="title-box">{MIGRATION_DATA[activeChip].title}</div>
              <div className="subtitle-box">{MIGRATION_DATA[activeChip].subtitle}</div>
              <div className="bar-animated" style={{ width: "100%" }}></div>
              <div className="bar" style={{ width: "70%", marginTop: "8px" }}></div>
              <div className="bar" style={{ width: "45%", marginTop: "6px" }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FEATURES DARK ---------------- */}
      <section className="features" id="features">
        <div className="wrap">
          <h2>
            Features built for channel growth <span>&amp; scale</span>
          </h2>
          <p>
            Every module a channel team needs — partners, deals, rewards, and
            enablement — working from one shared source of truth.
          </p>
          <div className="bento">
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                  <line x1="8" y1="2" x2="8" y2="18"/>
                  <line x1="16" y1="6" x2="16" y2="22"/>
                </svg>
              </span>
              Territory Mapping
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </span>
              Approval Workflows
            </div>
            <div className="b-card big">
              <div className="tagline">Deal Registration</div>
              <h3>List, Kanban, Funnel &amp; Aging views</h3>
              <p>
                Register a deal in seconds and track it from Discovery to
                Delivered &amp; Invoiced, in whichever view your team thinks in.
              </p>
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </span>
              Partner Tiers
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                  <line x1="7" y1="7" x2="7.01" y2="7"/>
                </svg>
              </span>
              Contact Influence Tags
            </div>

            <div className="b-card big">
              <div className="tagline">Rewards &amp; Gamification</div>
              <h3>Points, badges &amp; leaderboards</h3>
              <p>
                Turn partner engagement into a game, tied to real pipeline
                milestones — with built-in claims, approvals, and payouts.
              </p>
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="9"/>
                  <rect x="14" y="3" width="7" height="5"/>
                  <rect x="14" y="12" width="7" height="9"/>
                  <rect x="3" y="16" width="7" height="5"/>
                </svg>
              </span>
              Executive Dashboard
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                </svg>
              </span>
              Portfolio Catalog
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </span>
              Sales Readiness Score
            </div>

            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                  <line x1="6" y1="6" x2="6.01" y2="6"/>
                  <line x1="6" y1="18" x2="6.01" y2="18"/>
                </svg>
              </span>
              Multi-Tenant Architecture
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              SSO &amp; Role-Based Access
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
              </span>
              Audit Logs
            </div>
            <div className="b-card small">
              <span className="b-card-ico">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </span>
              60+ Integrations
            </div>
          </div>
          <a className="btn btn-primary view-all" href="#">
            View all features
          </a>
        </div>
      </section>

      {/* ---------------- TEAMS ---------------- */}
      <section className="teams" id="teams">
        <div className="wrap">
          <div className="teams-head">
            <h2>
              Built for <span>every role</span>. For any channel workflow.
            </h2>
            <p>
              From the partner manager registering a deal to the executive
              reading the revenue trend, AlignX ChannelOS fits the way each role
              already works.
            </p>
          </div>
          <div className="team-grid">
            <div
              className={`team-card team-1 ${activeTeamCard === 0 ? "active-card" : ""}`}
              onClick={() => setActiveTeamCard(0)}
            >
              <span className="role-badge">
                <span className="role-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </span>
                Channel Sales
              </span>
              <p>
                Register deals in seconds and track exactly what's blocking a win.
              </p>
            </div>
            <div
              className={`team-card team-2 ${activeTeamCard === 1 ? "active-card" : ""}`}
              onClick={() => setActiveTeamCard(1)}
            >
              <span className="role-badge">
                <span className="role-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                Partner Managers
              </span>
              <p>
                Monitor partner health and revenue attainment across the
                portfolio.
              </p>
            </div>
            <div
              className={`team-card team-3 ${activeTeamCard === 2 ? "active-card" : ""}`}
              onClick={() => setActiveTeamCard(2)}
            >
              <span className="role-badge">
                <span className="role-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </span>
                Platform Admins
              </span>
              <p>
                Manage tenants, roles, and integrations without leaving the
                platform.
              </p>
            </div>
            <div
              className={`team-card team-4 ${activeTeamCard === 3 ? "active-card" : ""}`}
              onClick={() => setActiveTeamCard(3)}
            >
              <span className="role-badge">
                <span className="role-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </span>
                Executives
              </span>
              <p>
                One dashboard for pipeline, ARR, and partner health — always
                current.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROOF ---------------- */}
      <section className="proof">
        <div className="wrap">
          <div className="proof-card">
            <div className="proof-left">
              <p>
                AlignX ChannelOS gives channel teams one live view of pipeline,
                partner health, and revenue attainment — the same numbers sales,
                partner managers, and the executive team are already looking at,
                updated in real time.
              </p>
              <div className="who">
                Inside the platform · Executive Dashboard
              </div>
            </div>
            <div className="proof-stats">
              <div className="proof-stat">
                <div className="num">$6.7M</div>
                <div className="lbl">active pipeline tracked</div>
              </div>
              <div className="proof-stat">
                <div className="num">12</div>
                <div className="lbl">partner tiers &amp; types managed</div>
              </div>
              <div className="proof-stat">
                <div className="num">100%</div>
                <div className="lbl">win-rate visibility on closed deals</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- LEADER / SECURITY ---------------- */}
      <section className="leader" id="security">
        <div className="wrap">
          <div className="leader-head">
            <h2>
              Built to <span>enterprise standards</span>, by every measure that
              matters
            </h2>
            <p>
              Multi-tenant architecture, role-based access, and audit-ready
              logging — designed for organizations running partner networks
              across multiple regions.
            </p>
          </div>
          <div className="leader-grid">
            <div className="leader-card a">
              <h3>Enterprise-grade security</h3>
              <p className="small">
                Your partner and deal data, locked down by default.
              </p>
              <div className="badge-row">
                <span className="sec-badge">
                  <span className="dot2"></span>MFA + SSO
                </span>
                <span className="sec-badge">
                  <span className="dot2"></span>Audit Logs
                </span>
                <span className="sec-badge">
                  <span className="dot2"></span>Multi-Tenant Isolation
                </span>
                <span className="sec-badge">
                  <span className="dot2"></span>Role-Based Access
                </span>
              </div>
            </div>
            <div className="leader-card b">
              <h3>Integrates with your stack</h3>
              <p className="small">
                Connect the tools your channel team already runs on.
              </p>
              <div className="integrations-row">
                <span className="int-chip">Salesforce</span>
                <span className="int-chip">HubSpot</span>
                <span className="int-chip">Slack</span>
                <span className="int-chip">Outlook</span>
                <span className="int-chip">Google Workspace</span>
                <span className="int-chip">Zoom</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY ---------------- */}
      <section className="gallery">
        <div className="wrap">
          <h2>
            See <span>AlignX ChannelOS</span> in action
          </h2>
          <p>
            A look inside the platform — from live pipeline tracking to deal
            registration and partner rewards.
          </p>
          <div className="gal-grid">
            <div className="gal-card">
              <div className="gal-img-wrap">
                <img
                  src="/action-dashboard.png"
                  alt="Executive Dashboard — AlignX ChannelOS"
                  className="gal-img"
                />
              </div>
              <div className="gal-cap">
                <div className="t">Executive Dashboard</div>
                <div className="s">
                  Real-time pipeline analytics, ARR trends, and partner health scorecards.
                </div>
              </div>
            </div>

            <div className="gal-card">
              <div className="gal-img-wrap">
                <img
                  src="/action-deals.png"
                  alt="Deal Registration & Pipeline"
                  className="gal-img"
                />
              </div>
              <div className="gal-cap">
                <div className="t">Deal Registration &amp; Pipeline</div>
                <div className="s">
                  List, Kanban, and Funnel views with automated anti-collision rules.
                </div>
              </div>
            </div>

            <div className="gal-card">
              <div className="gal-img-wrap">
                <img
                  src="/action-rewards.png"
                  alt="Rewards & Partner Gamification"
                  className="gal-img"
                />
              </div>
              <div className="gal-cap">
                <div className="t">Rewards &amp; Gamification</div>
                <div className="s">
                  Points, badges, leaderboards, and automated payout claim approvals.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="cta">
        <h2>Give your channel team one system to run on</h2>
        <p>
          Launch AlignX ChannelOS in weeks, not quarters. See your partners,
          pipeline, and payouts in one place from day one.
        </p>
        <div className="cta-ctas">
          <a className="btn btn-primary" href="/request-demo">
            Book a Demo
          </a>
          <a className="btn btn-ghost-light" href="/signup">
            Start Free Trial
          </a>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <a href="#" className="logo">
                <img src="/logo.png" alt="AlignX" className="logo-img foot-logo-img" />
              </a>
              <p>
                Partner relationship management for distributors, resellers, and
                system integrators — by Maxbyte Technologies.
              </p>
            </div>
            <div className="foot-col">
              <h4>Platform</h4>
              <a href="#">Dashboard</a>
              <a href="#">Partners</a>
              <a href="#">Deals</a>
              <a href="#">Rewards</a>
              <a href="#">Enablement</a>
            </div>
            <div className="foot-col">
              <h4>Solutions</h4>
              <a href="#">For Distributors</a>
              <a href="#">For Resellers</a>
              <a href="#">For System Integrators</a>
              <a href="#">For Alliance Partners</a>
            </div>
            <div className="foot-col">
              <h4>Resources</h4>
              <a href="#">Blog</a>
              <a href="#">Guides</a>
              <a href="#">Case Studies</a>
              <a href="#">Help Center</a>
            </div>
            <div className="foot-col">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
              <a href="/request-demo">Book a Demo</a>
            </div>
          </div>
          <div className="foot-bottom">
            <p>© 2026 AlignX. All Rights Reserved.</p>
            <div className="foot-social">
              <a href="#" aria-label="LinkedIn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9z"/>
                </svg>
              </a>
              <a href="#" aria-label="X (Twitter)">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#" aria-label="Contact Email">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ---------------- VIDEO MODAL ---------------- */}
      {isVideoModalOpen && (
        <div
          className="video-modal-overlay"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="video-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-modal-header">
              <div className="video-modal-title">
                <span>AlignX Product Walkthrough</span>
                <span className="live-tag">2-Min Demo</span>
              </div>
              <button
                className="video-modal-close"
                onClick={() => setIsVideoModalOpen(false)}
                aria-label="Close video"
              >
                ✕
              </button>
            </div>
            <div className="video-modal-body">
              <video
                src="/demo-video.mp4"
                controls
                autoPlay
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
