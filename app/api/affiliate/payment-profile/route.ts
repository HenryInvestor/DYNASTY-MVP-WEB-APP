import { cookies } from "next/headers";
import { fail, ok } from "@/lib/api/response";

type PaymentProfilePayload = {
  payout_method: "bank_transfer" | "paypal" | "wise" | "stripe" | "crypto";
  country?: string;
  recipient_name?: string;
  payment_email?: string;
  bank_name?: string;
  bank_account_number?: string;
  bank_account_holder?: string;
  swift_code?: string;
  blockchain_network?: string;
  wallet_tag?: string;
  wallet_address?: string;
  stripe_account_id?: string;
  notes?: string;
};

function generateReferralCode(email: string) {
  const base = email.split("@")[0].replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 4);
  const suffix = Math.floor(1000 + Math.random() * 9000).toString();
  return `${base || "TRDR"}${suffix}`;
}

async function resolveAffiliateIdBySessionEmail() {
  const sessionEmail = cookies().get("traderos_session_email")?.value ?? "";
  if (!sessionEmail) return { affiliateId: null, mode: "no_session" as const };

  const hasSupabaseEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (!hasSupabaseEnv) return { affiliateId: "demo-affiliate", mode: "demo_no_supabase" as const };

  const { supabaseServer } = await import("@/lib/supabase/server");

  let userId: string | null = null;
  const { data: userRow } = await supabaseServer
    .from("users")
    .select("id,email")
    .eq("email", sessionEmail)
    .maybeSingle();
  userId = (userRow as any)?.id ?? null;

  if (!userId) {
    const { data: insertedUser, error: insertUserError } = await supabaseServer
      .from("users")
      .insert({ email: sessionEmail } as any)
      .select("id")
      .single();
    if (insertUserError) {
      throw new Error(insertUserError.message);
    }
    userId = (insertedUser as any)?.id ?? null;
  }
  if (!userId) return { affiliateId: null, mode: "user_missing" as const };

  const { data: affiliateRow } = await supabaseServer
    .from("affiliates")
      .select("id")
    .eq("user_id", userId)
    .maybeSingle();
  let affiliateId = (affiliateRow as any)?.id ?? null;

  if (!affiliateId) {
    const { data: insertedAffiliate, error: insertAffiliateError } = await supabaseServer
      .from("affiliates")
      .insert({
        user_id: userId,
        referral_code: generateReferralCode(sessionEmail),
        commission_rate: 0.1,
        status: "active"
      } as any)
      .select("id")
      .single();
    if (insertAffiliateError) {
      throw new Error(insertAffiliateError.message);
    }
    affiliateId = (insertedAffiliate as any)?.id ?? null;
  }

  return { affiliateId, mode: "supabase" as const };
}

export async function GET() {
  try {
    const resolved = await resolveAffiliateIdBySessionEmail();
    if (!resolved.affiliateId) {
      return Response.json(ok({ profile: null, mode: resolved.mode }));
    }
    if (resolved.mode !== "supabase") {
      return Response.json(
        ok({
          profile: {
            payout_method: "bank_transfer",
            country: "Vietnam",
            recipient_name: "",
            payment_email: "",
            bank_name: "",
            bank_account_number: "",
            bank_account_holder: "",
            swift_code: "",
            blockchain_network: "",
            wallet_tag: "",
            wallet_address: "",
            stripe_account_id: "",
            notes: ""
          },
          commissionRatePercent: 10,
          mode: resolved.mode
        })
      );
    }

    const { supabaseServer } = await import("@/lib/supabase/server");
    const { data: affiliateRow } = await supabaseServer
      .from("affiliates")
      .select("commission_rate")
      .eq("id", resolved.affiliateId)
      .maybeSingle();
    const { data, error } = await supabaseServer
      .from("affiliate_payment_profiles")
      .select("*")
      .eq("affiliate_id", resolved.affiliateId)
      .maybeSingle();
    if (error) {
      return Response.json(
        fail({ code: "DB_ERROR", message: error.message }),
        { status: 500 }
      );
    }
    return Response.json(
      ok({
        profile: data ?? null,
        commissionRatePercent:
          Number.isFinite(Number((affiliateRow as any)?.commission_rate))
            ? Number((affiliateRow as any).commission_rate) * 100
            : 10,
        mode: "supabase"
      })
    );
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

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as PaymentProfilePayload;
    const resolved = await resolveAffiliateIdBySessionEmail();
    if (!resolved.affiliateId) {
      return Response.json(
        fail({ code: "UNAUTHORIZED", message: "No session affiliate" }),
        { status: 401 }
      );
    }
    if (resolved.mode !== "supabase") {
      return Response.json(ok({ saved: true, mode: resolved.mode }));
    }

    const { supabaseServer } = await import("@/lib/supabase/server");
    const affiliateId = resolved.affiliateId;

    const profileData = {
      affiliate_id: affiliateId,
      payout_method: payload.payout_method,
      country: payload.country ?? null,
      recipient_name: payload.recipient_name ?? null,
      payment_email: payload.payment_email ?? null,
      bank_name: payload.bank_name ?? null,
      bank_account_number: payload.bank_account_number ?? null,
      bank_account_holder: payload.bank_account_holder ?? null,
      swift_code: payload.swift_code ?? null,
      blockchain_network: payload.blockchain_network ?? null,
      wallet_tag: payload.wallet_tag ?? null,
      wallet_address: payload.wallet_address ?? null,
      stripe_account_id: payload.stripe_account_id ?? null,
      notes: payload.notes ?? null,
      updated_at: new Date().toISOString()
    };

    const { data: existingRow } = await supabaseServer
      .from("affiliate_payment_profiles")
      .select("id")
      .eq("affiliate_id", affiliateId)
      .maybeSingle();

    if ((existingRow as any)?.id) {
      const { error: updateError } = await supabaseServer
        .from("affiliate_payment_profiles")
        .update(profileData as any)
        .eq("id", (existingRow as any).id);
      if (updateError) {
        return Response.json(
          fail({ code: "DB_ERROR", message: updateError.message }),
          { status: 500 }
        );
      }
    } else {
      const { error: insertError } = await supabaseServer
        .from("affiliate_payment_profiles")
        .insert({
          ...profileData,
          created_at: new Date().toISOString()
        } as any);
      if (insertError) {
        return Response.json(
          fail({ code: "DB_ERROR", message: insertError.message }),
          { status: 500 }
        );
      }
    }

    return Response.json(ok({ saved: true, mode: "supabase" }));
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

