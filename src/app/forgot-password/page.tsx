"use client";

import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f4f7ff", padding: "40px 20px" }}>
      <div style={{ maxWidth: "540px", margin: "60px auto", background: "#ffffff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(16, 28, 54, 0.08)" }}>
        <Link href="/login" style={{ color: "#2f5fde", textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "24px" }}>
          ← Back to Login
        </Link>
        <h1 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "24px", marginBottom: "12px" }}>Reset Your Password</h1>
        <p style={{ color: "#5b6478", lineHeight: "1.5", fontSize: "14px", marginBottom: "24px" }}>
          Enter your work email address below and we will send a password reset link to your inbox.
        </p>

        <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#101c36", marginBottom: "6px" }}>Work Email Address</label>
            <input type="email" placeholder="alex@company.com" style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "1.5px solid #e3e8f5", outline: "none", fontSize: "14px" }} />
          </div>
          <button type="submit" style={{ padding: "14px", borderRadius: "999px", background: "#2f5fde", color: "#ffffff", border: "none", fontWeight: 700, fontSize: "14.5px", cursor: "pointer" }}>
            Send Password Reset Link →
          </button>
        </form>
      </div>
    </main>
  );
}
