import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function IntelligenceGraphPage() {
  return (
    <div className="flex flex-col gap-4 pb-2">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">
        Intelligence Graph
      </h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Interpreted evolution (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[15px] text-slate-700 leading-relaxed">
          Nơi hiển thị graph tiến hóa theo thời gian dựa trên các lớp: identity,
          decision, timing, behavior, strategy và AI coach insights.
          MVP skeleton chưa render chart dữ liệu thô.
        </CardContent>
      </Card>
    </div>
  );
}

