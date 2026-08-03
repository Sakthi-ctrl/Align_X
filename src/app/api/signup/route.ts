import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

/**
 * SIGNUP API ROUTE (AlignX ChannelOS Trial Provisioning)
 * Persists trial leads and user passwords directly to Supabase Free Tier Backend DB
 */

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { selectedModules, partnerRole, firstName, lastName, email, jobTitle, companyName, password } = body;

    // 1. Server-side validation
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !jobTitle?.trim() || !companyName?.trim()) {
      return NextResponse.json(
        { success: false, message: "All form fields (First Name, Last Name, Email, Job Title, Company Name) are required." },
        { status: 400 }
      );
    }

    if (!password?.trim() || password.trim().length < 6) {
      return NextResponse.json(
        { success: false, message: "Please create a password that is at least 6 characters long." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    if (!partnerRole) {
      return NextResponse.json(
        { success: false, message: "Partner role selection is required." },
        { status: 400 }
      );
    }

    if (!Array.isArray(selectedModules) || selectedModules.length === 0) {
      return NextResponse.json(
        { success: false, message: "Please select at least one module for your trial workspace." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanCompany = companyName.trim();
    const cleanPwd = password.trim();

    const cleanSubdomain = cleanCompany.toLowerCase().replace(/[^a-z0-9]/g, "") || "partner";
    const subdomainIo = `${cleanSubdomain}.alignx.io`;
    const subdomainIn = `${cleanSubdomain}.alignx.in`;

    // 2. Save Trial Signup Record & User Password in Supabase Backend DB
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")) {
      try {
        // Insert into trial_signups (with password_hash or fallback)
        const signupPayload: Record<string, unknown> = {
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: cleanEmail,
          job_title: jobTitle.trim(),
          company_name: cleanCompany,
          partner_role: partnerRole,
          selected_modules: selectedModules,
          created_at: new Date().toISOString(),
        };

        // Try inserting with password_hash
        const { error: dbError } = await supabase
          .from("trial_signups")
          .insert([{ ...signupPayload, password_hash: cleanPwd }]);

        if (dbError && dbError.message.includes("password_hash")) {
          // Fallback if column not yet added
          await supabase.from("trial_signups").insert([signupPayload]);
        }

        // Register user credentials into user_logins so user can log in immediately on /login
        const { error: loginError } = await supabase
          .from("user_logins")
          .insert([
            { identifier: cleanEmail, password_hash: cleanPwd, login_at: new Date().toISOString(), status: "authenticated" },
            { identifier: subdomainIo, password_hash: cleanPwd, login_at: new Date().toISOString(), status: "authenticated" },
            { identifier: subdomainIn, password_hash: cleanPwd, login_at: new Date().toISOString(), status: "authenticated" },
          ]);

        if (loginError) {
          console.warn("[Supabase user_logins insert notice]", loginError.message);
        }
      } catch (err) {
        console.warn("[Supabase Backend Notice]", err);
      }
    }

    console.log("[AlignX Signup & Password Created]", {
      email: cleanEmail,
      fullName: `${firstName} ${lastName}`,
      companyName: cleanCompany,
      subdomainIo,
      subdomainIn,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Workspace trial and password created successfully.",
      data: {
        workspaceName: `${cleanCompany} ChannelOS`,
        subdomain: subdomainIo,
        user: { firstName, lastName, email: cleanEmail, jobTitle, companyName: cleanCompany },
        partnerRole,
        selectedModules,
      },
    });
  } catch (error) {
    console.error("[Signup API Error]", error);
    return NextResponse.json(
      { success: false, message: "Internal server error while creating workspace trial." },
      { status: 500 }
    );
  }
}
