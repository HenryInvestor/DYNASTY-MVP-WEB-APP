import { fail, ok } from "@/lib/api/response";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const reportLevel = String(body?.reportLevel ?? "full");
    const reportType = String(body?.reportType ?? "Trader OS Full Report");
    const reportJson = body?.reportJson ?? {};

    // MVP skeleton: user_id lấy từ auth trong production.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const user_id = body?.user_id ?? null;

    await supabaseServer.from("reports").insert({
      user_id,
      report_type: reportType,
      report_level: reportLevel,
      report_json: reportJson
    } as any);

    return Response.json(ok({ created: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "REPORT_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

