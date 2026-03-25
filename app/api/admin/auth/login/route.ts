import { cookies } from "next/headers";
import { fail, ok } from "@/lib/api/response";

function isEmailInEnvAdminList(email: string) {
  const raw = process.env.ADMIN_EMAILS ?? "";
  const list = raw
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email);
}

async function isAdminEmail(email: string) {
  const hasSupabaseEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  if (!hasSupabaseEnv) {
    return isEmailInEnvAdminList(email);
  }

  const { supabaseServer } = await import("@/lib/supabase/server");

  // Preferred source: admin_users table.
  try {
    const { data } = await supabaseServer
      .from("admin_users")
      .select("email,status")
      .eq("email", email)
      .eq("status", "active")
      .maybeSingle();
    if (data) return true;
  } catch {
    // Ignore table missing / schema mismatch, fallback to env list.
  }

  return isEmailInEnvAdminList(email);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    if (!email) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing email" }),
        { status: 400 }
      );
    }

    const isAdmin = await isAdminEmail(email);
    if (!isAdmin) {
      return Response.json(
        fail({
          code: "FORBIDDEN",
          message: "Email is not in admin allowlist"
        }),
        { status: 403 }
      );
    }

    cookies().set("traderos_session_email", email, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });
    cookies().set("traderos_admin", "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });

    return Response.json(ok({ loggedIn: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_LOGIN_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}
