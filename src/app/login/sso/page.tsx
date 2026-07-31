"use client";

import Link from "next/link";

/**
 * ENTERPRISE SSO REDIRECT SCAFFOLD:
 * In a production SAML 2.0 / OIDC setup, this route would initiate an Identity Provider (IdP)
 * authorization code grant redirect (e.g., Okta, Azure AD / Microsoft Entra ID, PingIdentity, OneLogin).
 *
 * EXAMPLE NEXTAUTH.JS / CLERK / CUSTOM OAUTH INTEGRATION:
 * import { signIn } from "next-auth/react";
 * signIn("azure-ad", { callbackUrl: "/dashboard" });
 */

export default function SSOLoginPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f4f7ff", padding: "40px 20px" }}>
      <div style={{ maxWidth: "560px", margin: "60px auto", background: "#ffffff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(16, 28, 54, 0.08)", textAlign: "center" }}>
        <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#eaf0ff", color: "#2f5fde", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <h1 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "24px", marginBottom: "12px" }}>Single Sign-On (SSO) Authentication</h1>
        <p style={{ color: "#5b6478", lineHeight: "1.5", fontSize: "14px", marginBottom: "28px" }}>
          Enter your organization domain or work email to redirect to your corporate SAML / Azure AD / Okta identity provider.
        </p>

        <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#101c36", marginBottom: "6px" }}>Organization Domain or Work Email</label>
            <input type="text" placeholder="company.com or alex@company.com" style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "1.5px solid #e3e8f5", outline: "none", fontSize: "14px" }} />
          </div>
          <button type="submit" style={{ padding: "14px", borderRadius: "999px", background: "#2f5fde", color: "#ffffff", border: "none", fontWeight: 700, fontSize: "14.5px", cursor: "pointer" }}>
            Continue to Corporate IdP Login →
          </button>
        </form>

        <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #e3e8f5" }}>
          <Link href="/login" style={{ color: "#2f5fde", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}>
            ← Return to standard email login
          </Link>
        </div>
      </div>
    </main>
  );
}
