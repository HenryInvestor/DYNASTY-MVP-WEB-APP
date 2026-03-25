import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";
import { requireAdminAccess } from "@/lib/auth/admin";

export async function GET() {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    const { data } = await supabaseServer
      .from("payments")
      .select("id,user_id,provider,amount,currency,status,created_at,affiliate_id,referral_code")
      .order("created_at", { ascending: false })
      .limit(50);
    return Response.json(ok({ payments: data ?? [] }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_PAYMENTS_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

