import { fail, ok } from "@/lib/api/response";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const sessionEmail = cookies().get("traderos_session_email")?.value ?? "";
    const bodyEmail = String(body?.email ?? "").trim().toLowerCase();
    const email = (sessionEmail || bodyEmail).toLowerCase();
    if (!email) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing email" }),
        { status: 400 }
      );
    }

    const hasSupabaseEnv =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
    if (!hasSupabaseEnv) {
      return Response.json(
        ok({
          reports: [
            { id: "r_free_1", report_type: "Free Report", report_level: "free", created_at: new Date().toISOString() }
          ],
          mode: "demo_no_supabase"
        })
      );
    }

    const { supabaseServer } = await import("@/lib/supabase/server");
    const { data: userRow, error: userError } = await supabaseServer
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();
    if (userError) {
      return Response.json(
        fail({ code: "DB_ERROR", message: userError.message }),
        { status: 500 }
      );
    }
    const userId = (userRow as any)?.id ?? null;
    if (!userId) {
      return Response.json(ok({ reports: [], mode: "supabase_user_not_found" }));
    }

    const { data: rows, error: reportError } = await supabaseServer
      .from("reports")
      .select("id,report_type,report_level,created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (reportError) {
      return Response.json(
        fail({ code: "DB_ERROR", message: reportError.message }),
        { status: 500 }
      );
    }

    return Response.json(ok({ reports: rows ?? [], mode: "supabase" }));
  } catch (e) {
    return Response.json(
      fail({
        code: "INTERNAL_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

