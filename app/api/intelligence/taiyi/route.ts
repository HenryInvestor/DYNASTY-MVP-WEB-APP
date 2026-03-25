import { callGcfJson } from "@/lib/api/gcf";

export async function POST(req: Request) {
  const body = await req.json();
  return Response.json(
    await callGcfJson<{ chart_json: unknown }>({
      endpoint: "intelligence/taiyi",
      payload: body
    })
  );
}

