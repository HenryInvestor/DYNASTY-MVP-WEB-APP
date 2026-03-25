import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const referralCode = String(body?.referral_code ?? "").trim();
    const visitorId = String(body?.visitor_id ?? "").trim();
    if (!referralCode || !visitorId) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing referral_code or visitor_id" }),
        { status: 400 }
      );
    }

    await supabaseServer.from("affiliate_clicks").insert({
      affiliate_id: null, // MVP: production resolve from referral_code
      referral_code: referralCode,
      visitor_id: visitorId,
      ip_address: body?.ip_address ?? null,
      user_agent: body?.user_agent ?? null,
      created_at: new Date().toISOString()
    } as any);

    return Response.json(ok({ tracked: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "AFFILIATE_TRACK_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

