import { supabaseServer } from "@/lib/supabase/server";
import { fail, ok } from "@/lib/api/response";
import { requireAdminAccess } from "@/lib/auth/admin";

export async function GET() {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    // MVP skeleton: lấy danh sách users cơ bản (nếu bảng/tables có schema tương ứng).
    const { data } = await supabaseServer.from("users").select("id,email,created_at").limit(50);
    return Response.json(ok({ users: data ?? [] }));
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_USERS_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

