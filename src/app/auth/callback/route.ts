import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSafeAuthRedirect } from "@/lib/auth-redirect";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const requestedNext = request.nextUrl.searchParams.get("next") ?? "/";
  const next = getSafeAuthRedirect(requestedNext);

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set("error", "auth");
      return NextResponse.redirect(signInUrl);
    }
  }

  return NextResponse.redirect(new URL(next, request.url));
}
