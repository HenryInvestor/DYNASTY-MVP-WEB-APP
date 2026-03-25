import { strategyLibrary } from "@/lib/strategy";
import { ok } from "@/lib/api/response";

export async function GET() {
  return Response.json(ok({ strategies: strategyLibrary }));
}

