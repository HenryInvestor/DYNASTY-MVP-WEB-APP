import { fail, ok } from "@/lib/api/response";

export async function POST(req: Request) {
  try {
    const body = await req.json();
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

    // Nếu chưa có Supabase env thì vẫn trả success để không chặn flow checkout demo.
    if (!hasSupabaseEnv) {
      return Response.json(ok({ saved: false, mode: "demo_no_supabase" }));
    }

    const { supabaseServer } = await import("@/lib/supabase/server");

    // MVP: lưu email vào bảng users (nếu schema đã có).
    // Trong production nên map sang auth.users + profiles theo RLS.
    const { error } = await supabaseServer.from("users").upsert(
      { email },
      { onConflict: "email", ignoreDuplicates: false }
    );

    if (error) {
      return Response.json(
        fail({ code: "DB_ERROR", message: error.message }),
        { status: 500 }
      );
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

