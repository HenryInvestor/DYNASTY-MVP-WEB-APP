import { strategyLibrary } from "@/lib/strategy";
import { fail, ok } from "@/lib/api/response";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const key = String(body?.key ?? "").trim();
    if (!key) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing key" }),
        { status: 400 }
      );
    }
    const strategy = strategyLibrary.find((s) => s.key === key);
    if (!strategy) {
      return Response.json(
        fail({ code: "NOT_FOUND", message: "Strategy not found" }),
        { status: 404 }
      );
    }
    return Response.json(ok({ strategy }));
  } catch (e) {
    return Response.json(
      fail({
        code: "STRATEGY_DETAIL_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

