import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TimePage() {
  return (
    <div className="flex flex-col gap-4 pb-2">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">
        Time Intelligence
      </h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Opportunity Windows (Interpreted)
          </h2>
        </CardHeader>
        <CardContent className="text-[15px] text-slate-700 leading-relaxed">
          Hiệu suất thường tăng khi tín hiệu có cấu trúc rõ hơn và nhiễu thấp hơn.
          Bạn nên ưu tiên “khoảng thời gian quan sát” trước khi kích hoạt kế hoạch.
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Risk Cycles
          </h2>
        </CardHeader>
        <CardContent className="text-[15px] text-slate-700 leading-relaxed">
          Mức nhạy cảm rủi ro có xu hướng cao hơn khi nhịp biến động không ổn định.
          Trong các pha này, giảm tần suất kích hoạt và tuân thủ rủi ro cố định.
        </CardContent>
      </Card>
    </div>
  );
}

