import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/src/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const rawNext = searchParams.get("next");
  const next =
    rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
      ? rawNext
      : "/";

  if (!code) {
    console.error("OAuth callback did not include an authorization code", {
      error: searchParams.get("error"),
      errorDescription: searchParams.get("error_description"),
    });

    return NextResponse.redirect(
      new URL("/login?error=auth_callback_failed", origin),
    );
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("Supabase OAuth code exchange failed", error.message);

      return NextResponse.redirect(
        new URL("/login?error=auth_callback_failed", origin),
      );
    }

    return NextResponse.redirect(new URL(next, origin));
  } catch (error) {
    console.error(
      "Unexpected error while handling OAuth callback",
      error instanceof Error ? error.message : "Unknown callback error",
    );

    return NextResponse.redirect(
      new URL("/login?error=auth_callback_failed", origin),
    );
  }
}
