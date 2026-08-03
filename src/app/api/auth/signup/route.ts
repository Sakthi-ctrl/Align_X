import { NextResponse } from "next/server";

/**
 * SCAFFOLD SIGNUP API ROUTE (POST /api/auth/signup)
 * ==================================================
 * Handles partner registration scaffold.
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { identifier, password, name } = body;

    if (!identifier || typeof identifier !== "string" || !identifier.trim()) {
      return NextResponse.json(
        { success: false, message: "Work Email or Workspace URL is required." },
        { status: 400 }
      );
    }

    if (!password || typeof password !== "string" || password.length < 8) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Scaffold account creation successful.",
      user: {
        identifier: identifier.trim().toLowerCase(),
        name: name || "Partner Admin",
      },
    });
  } catch (error) {
    console.error("Auth signup scaffold error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error during account creation." },
      { status: 500 }
    );
  }
}
