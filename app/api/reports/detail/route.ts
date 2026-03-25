import { fail, ok } from "@/lib/api/response";
import { free7Sections, full22Sections } from "@/lib/reports/templates";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const sessionEmail = cookies().get("traderos_session_email")?.value ?? "";
    const bodyEmail = String(body?.email ?? "").trim().toLowerCase();
    const email = (sessionEmail || bodyEmail).toLowerCase();
    const reportId = String(body?.report_id ?? "").trim();

    if (!email || !reportId) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing email or report_id" }),
        { status: 400 }
      );
    }

    const hasSupabaseEnv =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
    if (!hasSupabaseEnv) {
      const demoLevel = reportId.includes("full") ? "full" : "free";
      return Response.json(
        ok({
          report: {
            id: reportId,
            report_level: demoLevel,
            report_json: { sections: demoLevel === "full" ? full22Sections : free7Sections }
          },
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
      return Response.json(
        fail({ code: "NOT_FOUND", message: "User not found" }),
        { status: 404 }
      );
    }

    const { data: row, error: reportError } = await supabaseServer
      .from("reports")
      .select("id,report_type,report_level,report_json,created_at,user_id")
      .eq("id", reportId)
      .eq("user_id", userId)
      .maybeSingle();

    if (reportError) {
      return Response.json(
        fail({ code: "DB_ERROR", message: reportError.message }),
        { status: 500 }
      );
    }
    if (!row) {
      return Response.json(
        fail({ code: "NOT_FOUND", message: "Report not found" }),
        { status: 404 }
      );
    }

    return Response.json(ok({ report: row, mode: "supabase" }));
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

