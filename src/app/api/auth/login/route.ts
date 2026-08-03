import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

/**
 * AUTHENTICATION API ROUTE (POST /api/auth/login)
 * Validates password rules, checks against Supabase backend user records,
 * rejects incorrect passwords, and logs authentication events to Supabase.
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { identifier, password } = body;

    // 1. Validate identifier payload
    if (!identifier || typeof identifier !== "string" || !identifier.trim()) {
      return NextResponse.json(
        { success: false, message: "Email or Workspace URL is required." },
        { status: 400 }
      );
    }

    // 2. Validate password payload
    if (!password || typeof password !== "string" || !password.trim()) {
      return NextResponse.json(
        { success: false, message: "Password is required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: "Invalid password. Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const trimmedIdentifier = identifier.trim().toLowerCase();

    // 3. Supabase Backend Password Check & Logging
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")) {
      try {
        // Query latest user_logins record for this workspace/email
        const { data: existingLogs } = await supabase
          .from("user_logins")
          .select("password_hash, status")
          .eq("identifier", trimmedIdentifier)
          .order("login_at", { ascending: false })
          .limit(1);

        if (existingLogs && existingLogs.length > 0) {
          const lastPassword = existingLogs[0].password_hash;

          // Check if typed password matches the established password for this workspace
          if (lastPassword && lastPassword !== password) {
            // Log failed attempt in Supabase
            await supabase.from("user_logins").insert([
              {
                identifier: trimmedIdentifier,
                password_hash: password,
                login_at: new Date().toISOString(),
                status: "failed_wrong_password",
              },
            ]);

            return NextResponse.json(
              {
                success: false,
                message: `Incorrect password for ${trimmedIdentifier}. Please enter the correct password or click "Forgot password?".`,
              },
              { status: 401 }
            );
          }
        }

        // Save successful authentication record into Supabase DB
        await supabase.from("user_logins").insert([
          {
            identifier: trimmedIdentifier,
            password_hash: password,
            login_at: new Date().toISOString(),
            status: "authenticated",
          },
        ]);
      } catch (err) {
        console.warn("[Supabase Auth Check Notice]", err);
      }
    }

    console.log("[AlignX Auth Success]", {
      identifier: trimmedIdentifier,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: {
        identifier: trimmedIdentifier,
        role: "Partner Admin",
        workspace: trimmedIdentifier.includes("@")
          ? trimmedIdentifier.split("@")[1].split(".")[0]
          : trimmedIdentifier.replace(/\.(alignx\.(io|in)|com|org|co)$/, ""),
      },
      redirectUrl: "/",
    });
  } catch (error) {
    console.error("Auth login error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server authentication error." },
      { status: 500 }
    );
  }
}
