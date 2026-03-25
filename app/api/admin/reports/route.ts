import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";
import { requireAdminAccess } from "@/lib/auth/admin";

export async function GET() {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    const { data } = await supabaseServer
      .from("reports")
      .select("id,user_id,report_type,report_level,created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    return Response.json(ok({ reports: data ?? [] }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_REPORTS_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

