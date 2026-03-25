import { ok } from "@/lib/api/response";

export async function GET() {
  return Response.json(
    ok({
      cycles: [
        { id: "c1", label: "Opportunity Window (MVP)", score: 0.68, notes: "Ưu tiên chu kỳ có cấu trúc tín hiệu rõ." },
        { id: "c2", label: "Risk Cycle (MVP)", score: 0.42, notes: "Giảm tần suất kích hoạt khi độ nhiễu tăng." }
      ]
    })
  );
}

