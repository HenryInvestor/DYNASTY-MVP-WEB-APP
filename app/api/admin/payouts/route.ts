import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";
import { requireAdminAccess } from "@/lib/auth/admin";

export async function POST(req: Request) {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    const body = await req.json();
    const payoutId = String(body?.payout_id ?? "").trim();
    const approve = Boolean(body?.approve ?? true);
    if (!payoutId) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing payout_id" }),
        { status: 400 }
      );
    }

    await supabaseServer
      .from("affiliate_payouts")
      .update({ payout_status: approve ? "paid" : "rejected", processed_at: new Date().toISOString() } as any)
      .eq("id", payoutId);

    return Response.json(ok({ updated: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_PAYOUTS_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

