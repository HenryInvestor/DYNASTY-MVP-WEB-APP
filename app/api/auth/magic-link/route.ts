import { fail, ok } from "@/lib/api/response";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim();
    const bypassRequested = Boolean(body?.bypass);
    const allowBypass = process.env.ALLOW_TEST_AUTH_BYPASS === "true";

    if (bypassRequested && allowBypass) {
      return Response.json(
        ok({
          redirectUrl: "/dashboard",
          mode: "test_bypass"
        })
      );
    }

    if (!email) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing email" }),
        { status: 400 }
      );
    }

    const redirectTo =
      process.env.NEXT_PUBLIC_APP_BASE_URL ??
      "http://localhost:3000/dashboard";

    const hasSupabaseEnv =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

    // Dev-safe fallback: nếu chưa cấu hình Supabase, không chặn user flow.
    if (!hasSupabaseEnv) {
      return Response.json(
        ok({
          redirectUrl: "/dashboard",
          mode: "env_missing_demo_fallback"
        })
      );
    }

    const { supabaseServer } = await import("@/lib/supabase/server");

    const { error } = await supabaseServer.auth.signInWithOtp({
      email,
      options: {
        // Supabase will send a magic link and redirect after auth.
        emailRedirectTo: `${redirectTo}`
      }
    });

    if (error) {
      return Response.json(
        fail({ code: "OTP_FAILED", message: error.message }),
        { status: 400 }
      );
    }

    return Response.json(ok({ redirectUrl: redirectTo }));
  } catch (e) {
    const message = e instanceof Error ? e.message : "Could not send magic link";
    return Response.json(
      fail({
        code: "INTERNAL_ERROR",
        message
      }),
      { status: 500 }
    );
  }
}

