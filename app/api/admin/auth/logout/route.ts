import { cookies } from "next/headers";
import { ok } from "@/lib/api/response";

export async function POST() {
  cookies().set("traderos_admin", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 0
  });
  cookies().set("traderos_session_email", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 0
  });
  return Response.json(ok({ loggedOut: true }));
}
