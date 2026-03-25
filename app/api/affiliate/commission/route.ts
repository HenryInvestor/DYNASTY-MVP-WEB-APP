import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const affiliateId = String(body?.affiliate_id ?? "").trim();
    const referralId = String(body?.referral_id ?? "").trim() || null;
    const paymentId = String(body?.payment_id ?? "").trim();
    const commissionAmount = Number(body?.commission_amount ?? 0);
    const currency = String(body?.currency ?? "VND");

    if (!affiliateId || !paymentId || !Number.isFinite(commissionAmount)) {
      return Response.json(
        fail({
          code: "BAD_REQUEST",
          message: "Missing affiliate_id, payment_id or commission_amount"
        }),
        { status: 400 }
      );
    }

    await supabaseServer.from("affiliate_commissions").insert({
      affiliate_id: affiliateId,
      referral_id: referralId,
      payment_id: paymentId,
      commission_amount: commissionAmount,
      currency,
      status: "pending",
      created_at: new Date().toISOString()
    } as any);

    return Response.json(ok({ created: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "AFFILIATE_COMMISSION_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

