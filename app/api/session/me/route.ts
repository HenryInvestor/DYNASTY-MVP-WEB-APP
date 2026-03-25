import { cookies } from "next/headers";
import { ok } from "@/lib/api/response";

export async function GET() {
  const email = cookies().get("traderos_session_email")?.value ?? null;
  return Response.json(ok({ email }));
}

