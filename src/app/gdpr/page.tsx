import Link from "next/link";

export default function GDPRPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f4f7ff", padding: "40px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "#ffffff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(16, 28, 54, 0.08)" }}>
        <Link href="/" style={{ color: "#2f5fde", textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "24px" }}>
          ← Back to AlignX ChannelOS
        </Link>
        <h1 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", marginBottom: "16px" }}>GDPR Compliance Statement</h1>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          AlignX ChannelOS is fully committed to compliance with the General Data Protection Regulation (GDPR) (EU 2016/679). We ensure that data of European citizens is collected, stored, and processed securely.
        </p>
        <h2 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "18px", marginTop: "24px", marginBottom: "10px" }}>1. Data Subject Rights</h2>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          As a data subject, you have the right to access, rectify, restrict, or request erasure of your personal data at any time by contacting our Privacy Team.
        </p>
        <h2 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "18px", marginTop: "24px", marginBottom: "10px" }}>2. Data Isolation & Security</h2>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          Our multi-tenant platform employs logical data isolation, role-based access control, and end-to-end encryption for all stored partner records and deal registrations.
        </p>
      </div>
    </main>
  );
}
