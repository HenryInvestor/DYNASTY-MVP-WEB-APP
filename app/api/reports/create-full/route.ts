import { fail, ok } from "@/lib/api/response";
import { full22Sections } from "@/lib/reports/templates";

type Payload = { email: string };

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Payload;
    const email = String(body?.email ?? "").trim().toLowerCase();
    if (!email) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing email" }),
        { status: 400 }
      );
    }

    const hasSupabaseEnv =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
    if (!hasSupabaseEnv) {
      return Response.json(ok({ created: true, mode: "demo_no_supabase" }));
    }

    const { supabaseServer } = await import("@/lib/supabase/server");

    let userId: string | null = null;
    const { data: userRow } = await supabaseServer
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();
    userId = (userRow as any)?.id ?? null;

    if (!userId) {
      const { data: insertedUser, error: userInsertError } = await supabaseServer
        .from("users")
        .insert({ email } as any)
        .select("id")
        .single();
      if (userInsertError) {
        return Response.json(
          fail({ code: "DB_ERROR", message: userInsertError.message }),
          { status: 500 }
        );
      }
      userId = (insertedUser as any)?.id ?? null;
    }

    if (!userId) {
      return Response.json(
        fail({ code: "DB_ERROR", message: "Could not resolve user id" }),
        { status: 500 }
      );
    }

    const { data: existingFull } = await supabaseServer
      .from("reports")
      .select("id")
      .eq("user_id", userId)
      .eq("report_level", "full")
      .maybeSingle();

    if (!existingFull) {
      const fullReportJson = {
        sections: full22Sections,
        generated_from: "checkout_mvp",
        generated_at: new Date().toISOString()
      };
      const { error: insertError } = await supabaseServer.from("reports").insert({
        user_id: userId,
        report_type: "Trader OS Full Report",
        report_level: "full",
        report_json: fullReportJson
      } as any);

      if (insertError) {
        return Response.json(
          fail({ code: "DB_ERROR", message: insertError.message }),
          { status: 500 }
        );
      }
    }

    return Response.json(ok({ created: true, mode: "supabase" }));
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

