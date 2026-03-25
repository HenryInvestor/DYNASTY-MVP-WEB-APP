import { fail, ok } from "@/lib/api/response";
import { requireAdminAccess } from "@/lib/auth/admin";

export async function GET() {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    const hasSupabaseEnv =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

    if (!hasSupabaseEnv) {
      return Response.json(ok({ affiliates: [], mode: "demo_no_supabase" }));
    }

    const { supabaseServer } = await import("@/lib/supabase/server");

    const { data: affiliates, error: affiliatesError } = await supabaseServer
      .from("affiliates")
      .select("id,user_id,referral_code,commission_rate,status,created_at");

    if (affiliatesError) {
      return Response.json(
        fail({ code: "DB_ERROR", message: affiliatesError.message }),
        { status: 500 }
      );
    }

    const affiliateIds = (affiliates ?? []).map((a: any) => a.id);

    const { data: paymentProfiles, error: profilesError } =
      affiliateIds.length > 0
        ? await supabaseServer
            .from("affiliate_payment_profiles")
            .select(
              "id,affiliate_id,payout_method,country,recipient_name,payment_email,bank_name,bank_account_number,bank_account_holder,swift_code,blockchain_network,wallet_tag,wallet_address,stripe_account_id,notes,created_at,updated_at"
            )
            .in("affiliate_id", affiliateIds)
        : { data: [], error: null };

    if (profilesError) {
      return Response.json(
        fail({ code: "DB_ERROR", message: profilesError.message }),
        { status: 500 }
      );
    }

    const profileMap = new Map<string, any>();
    (paymentProfiles ?? []).forEach((p: any) => profileMap.set(p.affiliate_id, p));

    const rows = (affiliates ?? []).map((a: any) => ({
      ...a,
      commission_rate_percent: Number.isFinite(Number(a.commission_rate))
        ? Number(a.commission_rate) * 100
        : null,
      payment_profile: profileMap.get(a.id) ?? null
    }));

    return Response.json(ok({ affiliates: rows, mode: "supabase" }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_AFFILIATES_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

type UpdateCommissionPayload = {
  affiliate_id?: string;
  commission_rate_percent?: number;
};

export async function PATCH(req: Request) {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    const body = (await req.json()) as UpdateCommissionPayload;
    const affiliateId = String(body?.affiliate_id ?? "").trim();
    const ratePercent = Number(body?.commission_rate_percent ?? NaN);

    if (!affiliateId || !Number.isFinite(ratePercent) || ratePercent < 0 || ratePercent > 100) {
      return Response.json(
        fail({
          code: "BAD_REQUEST",
          message: "affiliate_id and commission_rate_percent (0-100) are required"
        }),
        { status: 400 }
      );
    }

    const hasSupabaseEnv =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
    if (!hasSupabaseEnv) {
      return Response.json(ok({ updated: true, mode: "demo_no_supabase" }));
    }

    const { supabaseServer } = await import("@/lib/supabase/server");
    const { error } = await supabaseServer
      .from("affiliates")
      .update({ commission_rate: ratePercent / 100 } as any)
      .eq("id", affiliateId);

    if (error) {
      return Response.json(
        fail({ code: "DB_ERROR", message: error.message }),
        { status: 500 }
      );
    }

    return Response.json(ok({ updated: true, mode: "supabase" }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_AFFILIATE_UPDATE_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

