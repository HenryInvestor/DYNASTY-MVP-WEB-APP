import { fail, ok } from "@/lib/api/response";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const provider = "myfxbook";
    const accountId = String(body?.account_id ?? "").trim() || null;
    const accountName = String(body?.account_name ?? "Myfxbook Account");
    const accountType = String(body?.account_type ?? "portfolio");
    const baseCurrency = String(body?.base_currency ?? "USD");
    const userId = String(body?.user_id ?? "").trim();

    if (!userId) {
      return Response.json(
        fail({ code: "UNAUTHORIZED", message: "Missing user_id (MVP)" }),
        { status: 401 }
      );
    }

    if (!accountId) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing account_id" }),
        { status: 400 }
      );
    }

    await supabaseServer.from("connected_accounts").insert({
      user_id: userId,
      provider,
      account_id: accountId,
      connection_status: "connected",
      created_at: new Date().toISOString()
    } as any);

    await supabaseServer.from("trading_accounts").insert({
      user_id: userId,
      provider,
      account_name: accountName,
      account_type: accountType,
      base_currency: baseCurrency,
      created_at: new Date().toISOString()
    } as any);

    return Response.json(ok({ connected: true }));
  } catch (e) {
    return Response.json(
      fail({
        code: "MYFXBOOK_CONNECT_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

