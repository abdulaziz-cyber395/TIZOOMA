import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { getSafeAuthRedirect } from "@/lib/auth-redirect";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const privateRoutes = [
    "/",
    "/companion",
    "/direction",
    "/goals",
    "/journal",
    "/challenges",
    "/development",
    "/settings",
  ];
  const isPrivateRoute = privateRoutes.some((route) =>
    route === "/"
      ? request.nextUrl.pathname === "/"
      : request.nextUrl.pathname === route ||
        request.nextUrl.pathname.startsWith(`${route}/`),
  );

  if (isPrivateRoute) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set(
        "next",
        getSafeAuthRedirect(`${request.nextUrl.pathname}${request.nextUrl.search}`),
      );
      return NextResponse.redirect(signInUrl);
    }
  }

  if (request.nextUrl.pathname === "/sign-in") {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const destination = getSafeAuthRedirect(request.nextUrl.searchParams.get("next"));
      return NextResponse.redirect(new URL(destination, request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/sign-in",
    "/companion/:path*",
    "/direction/:path*",
    "/goals/:path*",
    "/journal/:path*",
    "/challenges/:path*",
    "/development/:path*",
    "/settings/:path*",
  ],
};
