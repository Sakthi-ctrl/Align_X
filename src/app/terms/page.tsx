import Link from "next/link";

export default function TermsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f4f7ff", padding: "40px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "#ffffff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(16, 28, 54, 0.08)" }}>
        <Link href="/" style={{ color: "#2f5fde", textDecoration: "none", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "24px" }}>
          ← Back to AlignX ChannelOS
        </Link>
        <h1 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", marginBottom: "16px" }}>Terms of Service</h1>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          Welcome to AlignX ChannelOS. By accessing or using our platform, services, and demo scheduling tools, you agree to be bound by these Terms of Service.
        </p>
        <h2 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "18px", marginTop: "24px", marginBottom: "10px" }}>1. Use of Services</h2>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          AlignX ChannelOS provides partner relationship management software for enterprise distributors, resellers, and system integrators. You agree to use our platform in compliance with all applicable laws and regulations.
        </p>
        <h2 style={{ fontFamily: "var(--font-sora), sans-serif", color: "#101c36", fontSize: "18px", marginTop: "24px", marginBottom: "10px" }}>2. Demo Bookings &amp; Communication</h2>
        <p style={{ color: "#5b6478", lineHeight: "1.6", marginBottom: "20px" }}>
          By requesting a demo, you consent to receiving scheduling updates and follow-up communication from our sales and engineering team.
        </p>
      </div>
    </main>
  );
}
