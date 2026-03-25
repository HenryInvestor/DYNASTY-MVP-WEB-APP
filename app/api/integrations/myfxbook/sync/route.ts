import { callGcfJson } from "@/lib/api/gcf";
import { ok } from "@/lib/api/response";

export async function POST(req: Request) {
  const body = await req.json();

  // MVP: nếu GCF chưa cấu hình, trả về skeleton.
  // Production: gọi GCF để import trade_history + performance_metrics, sau đó cập nhật behavior/decision/timing.
  const gcf = await callGcfJson<{ imported_count: number; metrics_updated: boolean }>({
    endpoint: "integrations/myfxbook/sync",
    payload: body
  });

  if (gcf.ok) return Response.json(gcf);
  return Response.json(ok({ imported_count: 0, metrics_updated: false }));
}

