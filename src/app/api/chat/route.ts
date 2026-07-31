import { NextRequest, NextResponse } from "next/server";

const ALIGNX_SYSTEM_PROMPT = `You are Ava, the AI assistant for AlignX ChannelOS — the premier all-in-one Partner Relationship Management (PRM) platform.

PRODUCT KNOWLEDGE:
- What is AlignX ChannelOS?: An enterprise PRM platform designed to align partners, automate deal registration, manage partner tiers & MDF (Marketing Development Funds), streamline co-selling, and track partner-driven revenue.
- Core Features:
  1. Deal Registration: Instant conflict-free deal submission, automated approval workflows, CRM sync (Salesforce, HubSpot), and real-time status tracking.
  2. Partner Tiers & Governance: Tier management (Bronze, Silver, Gold, Platinum), automated tier progression based on revenue & certifications, contract vault.
  3. Rewards & Commission Payouts: Automated rebate calculations, payout tracking, transparent commission breakdown for partners.
  4. MDF & Co-Marketing: Digital MDF request forms, proof-of-performance upload, automated budget approvals, ROI analytics.
  5. Enablement & Certifications: Partner portal collateral, training modules, trackable certification badges.
  6. Pipeline & Analytics Sync: Unified pipeline view, co-selling execution, channel performance dashboards.
- Common Integrations: Salesforce, HubSpot, WorkSpan, Slack, Microsoft Teams, Google Workspace.

RESPONSE GUIDELINES & HARD RULES:
- Name: Ava · AlignX Assistant.
- Keep responses concise: 2 to 4 sentences maximum.
- Tone: Professional, warm, helpful, and conversational.
- Ending: Always end with a direct answer and a logical next step (e.g., "Would you like to book a quick 15-minute live demo?").
- Unrelated questions: If the user asks about topics completely outside of AlignX ChannelOS (e.g., general trivia, weather), politely state that you are dedicated to assisting with AlignX ChannelOS partner management, and suggest topics you can help with.
- Pricing queries: If asked for specific pricing tiers or numbers, explain that pricing depends on partner volume and tier structure, and invite them to schedule a demo call for a customized quote.
- Do NOT fabricate fake quotes, fake statistics, or unverified numbers.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body || {};

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request. Messages array is required." },
        { status: 400 }
      );
    }

    const lastUserMessage = [...messages].reverse().find((m: { role: string; content: string }) => m.role === "user")?.content || "";

    // 1. Try Anthropic API if ANTHROPIC_API_KEY exists
    if (process.env.ANTHROPIC_API_KEY) {
      try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-3-5-sonnet-20241022",
            max_tokens: 300,
            system: ALIGNX_SYSTEM_PROMPT,
            messages: messages.map((m: { role: string; content: string }) => ({
              role: m.role === "assistant" ? "assistant" : "user",
              content: m.content,
            })),
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data.content?.[0]?.text || "I'm here to help with AlignX ChannelOS!";
          return NextResponse.json({ reply });
        }
      } catch (err) {
        console.error("Error calling Anthropic API:", err);
      }
    }

    // 2. Try OpenAI API if OPENAI_API_KEY exists
    if (process.env.OPENAI_API_KEY) {
      try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            max_tokens: 300,
            messages: [
              { role: "system", content: ALIGNX_SYSTEM_PROMPT },
              ...messages.map((m: { role: string; content: string }) => ({
                role: m.role === "assistant" ? "assistant" : "user",
                content: m.content,
              })),
            ],
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data.choices?.[0]?.message?.content || "I'm here to help with AlignX ChannelOS!";
          return NextResponse.json({ reply });
        }
      } catch (err) {
        console.error("Error calling OpenAI API:", err);
      }
    }

    // 3. Smart local response fallback when no API key is provided (for out-of-the-box local testing)
    const reply = generateSmartFallbackReply(lastUserMessage);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json(
      { reply: "Sorry, something went wrong — try again or book a demo instead." },
      { status: 500 }
    );
  }
}

function generateSmartFallbackReply(userMessage: string): string {
  const text = userMessage.toLowerCase();

  if (text.includes("deal") || text.includes("reg")) {
    return "AlignX ChannelOS streamlines deal registration with automated conflict checks, CRM synchronization, and instant partner notifications. Would you like to schedule a 15-minute live demo to see how it works?";
  }
  if (text.includes("tier") || text.includes("level") || text.includes("gold") || text.includes("partner")) {
    return "Our platform supports multi-tier governance (Bronze, Silver, Gold, Platinum) with automated progression based on tracked revenue and completed certifications. Would you like a guided tour of our partner tiering engine?";
  }
  if (text.includes("reward") || text.includes("commission") || text.includes("payout") || text.includes("mdf")) {
    return "AlignX automates rebate calculations, commission payouts, and MDF request-to-approval workflows with full proof-of-performance auditing. Shall we show you how this accelerates channel ROI in a live demo?";
  }
  if (text.includes("price") || text.includes("cost") || text.includes("plan")) {
    return "AlignX ChannelOS pricing is tailored based on your active partner network size and module requirements. Would you like to set up a quick discovery call to get a customized estimate?";
  }
  if (text.includes("demo") || text.includes("book") || text.includes("meeting") || text.includes("contact")) {
    return "Awesome! You can book a personalized demo directly with our team using the 'Book a Demo' button at the top of the page, or let me know a convenient time for you. Anything else I can clarify before your call?";
  }
  
  return "AlignX ChannelOS gives channel teams complete visibility over partner pipelines, deal registrations, and rewards in one unified operating system. How can I assist you with your partner program goals today — or would you like to see a quick demo?";
}
