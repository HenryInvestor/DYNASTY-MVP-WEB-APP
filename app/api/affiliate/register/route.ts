import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const referralCode = String(body?.referral_code ?? "").trim();
    const referredUserId = String(body?.referred_user_id ?? "").trim();
    if (!referralCode || !referredUserId) {
      return Response.json(
        fail({
          code: "BAD_REQUEST",
          message: "Missing referral_code or referred_user_id"
        }),
        { status: 400 }
      );
    }

    // MVP skeleton: map referral code -> affiliate and insert referral row.
    const { data: affiliateRow } = await supabaseServer
      .from("affiliates")
      .select("id")
      .eq("referral_code", referralCode)
      .maybeSingle();

    const affiliateId = (affiliateRow as any)?.id ?? null;
    if (!affiliateId) {
      return Response.json(
        fail({ code: "AFFILIATE_NOT_FOUND", message: "Referral code not found" }),
        { status: 404 }
      );
    }

    await supabaseServer.from("referrals").insert({
      affiliate_id: affiliateId,
      referred_user_id: referredUserId,
      referral_code: referralCode,
      status: "pending"
    } as any);

    return Response.json(ok({ created: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "AFFILIATE_REGISTER_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

