import { cookies } from "next/headers";
import { fail } from "@/lib/api/response";

export function requireAdminAccess(): Response | null {
  const cookieStore = cookies();
  const admin = cookieStore.get("traderos_admin")?.value;
  const sessionEmail = cookieStore.get("traderos_session_email")?.value;
  if (admin === "1" && sessionEmail) return null;

  return Response.json(
    fail({ code: "UNAUTHORIZED", message: "Admin login required" }),
    { status: 401 }
  );
}
