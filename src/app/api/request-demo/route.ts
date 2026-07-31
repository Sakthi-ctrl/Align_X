import { NextRequest, NextResponse } from "next/server";

/**
 * NOTE ON REAL CALENDAR BOOKING / AVAILABILITY SYNC:
 * Real calendar-slot booking (checking actual availability, preventing double-booking,
 * and syncing directly to a representative's Google Calendar or Outlook) requires a
 * dedicated scheduling backend integration.
 *
 * RECOMMENDED NEXT STEPS:
 * 1. Cal.com API (https://cal.com/docs/api-reference) — self-hosted or cloud API for programmatic bookings.
 * 2. Google Calendar API (v3) / Microsoft Graph API — for checking busy slots and creating calendar events directly.
 *
 * The current implementation captures the user's requested date, time slot, and contact details as a structured lead payload.
 */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      date,
      time,
      timezone,
      email,
      firstName,
      lastName,
      phone,
      jobTitle,
      companyName,
      partnerSize,
      useCase,
      notes,
    } = body || {};

    // 1. Server-side validation of required fields
    if (
      !date ||
      !time ||
      !timezone ||
      !email ||
      !firstName ||
      !lastName ||
      !jobTitle ||
      !companyName ||
      !partnerSize ||
      !useCase
    ) {
      return NextResponse.json(
        { error: "Missing required fields. Please complete all required steps." },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 }
      );
    }

    // 2. Email Dispatch Scaffold (TODO: Configure Resend or Nodemailer)
    // env variables: RESEND_API_KEY, SALES_INBOX_EMAIL
    if (process.env.RESEND_API_KEY) {
      try {
        const salesEmail = process.env.SALES_INBOX_EMAIL || "sales@alignxchannelos.com";
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "AlignX Demo System <demos@alignxchannelos.com>",
            to: salesEmail,
            subject: `New AlignX Demo Request: ${firstName} ${lastName} (${companyName})`,
            html: `
              <h2>New Demo Booking Request</h2>
              <p><strong>Date & Time:</strong> ${date} at ${time} (${timezone})</p>
              <p><strong>Name:</strong> ${firstName} ${lastName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "N/A"}</p>
              <p><strong>Job Title:</strong> ${jobTitle}</p>
              <p><strong>Company:</strong> ${companyName}</p>
              <p><strong>Partner Network Size:</strong> ${partnerSize}</p>
              <p><strong>Primary Use Case:</strong> ${useCase}</p>
              <p><strong>Notes:</strong> ${notes || "None provided"}</p>
            `,
          }),
        });
      } catch (emailErr) {
        console.error("Failed to send notification email via Resend:", emailErr);
      }
    } else {
      console.log("Demo Request Received (No RESEND_API_KEY configured):", {
        date,
        time,
        timezone,
        email,
        name: `${firstName} ${lastName}`,
        companyName,
        partnerSize,
        useCase,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Demo request booked successfully",
      details: {
        date,
        time,
        timezone,
        email,
        name: `${firstName} ${lastName}`,
        companyName,
      },
    });
  } catch (error) {
    console.error("Request demo error:", error);
    return NextResponse.json(
      { error: "Something went wrong — please try again or email sales@alignxchannelos.com directly." },
      { status: 500 }
    );
  }
}
