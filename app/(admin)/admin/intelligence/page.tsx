import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminIntelligencePage() {
  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">
        Intelligence
      </h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Graphs + engines (black-box) (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Admin xem interpret outputs: confidence, data_sources, graph_version
          và lịch sử snapshot. Không hiển thị biểu đồ siêu hình.
        </CardContent>
      </Card>
    </div>
  );
}

