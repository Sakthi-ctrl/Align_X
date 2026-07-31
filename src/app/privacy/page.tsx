import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f4f7ff", padding: "40px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "#ffffff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(16, 28, 54, 0.08)" }}>
        <Link href="/" style={{ color: "#2f5fde", textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "24px" }}>
          ← Back to AlignX ChannelOS
        </Link>
        <h1 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", marginBottom: "16px" }}>Privacy Policy</h1>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          At AlignX ChannelOS, we take your data privacy and security seriously. This policy outlines how we handle information submitted through our website and demo requests.
        </p>
        <h2 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "18px", marginTop: "24px", marginBottom: "10px" }}>1. Information We Collect</h2>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          We collect work contact information (name, work email, phone, company name, partner network size) provided voluntarily when booking a demo or requesting information.
        </p>
        <h2 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "18px", marginTop: "24px", marginBottom: "10px" }}>2. How We Use Data</h2>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          Your data is strictly used to customize your demo walkthrough, respond to inquiries, and provide multi-tenant security assurances. We never sell your personal information.
        </p>
      </div>
    </main>
  );
}
