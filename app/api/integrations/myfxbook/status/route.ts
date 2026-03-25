import { fail, ok } from "@/lib/api/response";
import { supabaseServer } from "@/lib/supabase/server";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const userId = url.searchParams.get("user_id") ?? "";
    if (!userId) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing user_id" }),
        { status: 400 }
      );
    }

    const { data } = await supabaseServer
      .from("connected_accounts")
      .select("connection_status")
      .eq("user_id", userId)
      .eq("provider", "myfxbook")
      .maybeSingle();

    return Response.json(ok({ status: (data as any)?.connection_status ?? "unknown" }));
  } catch (e) {
    return Response.json(
      fail({
        code: "MYFXBOOK_STATUS_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

