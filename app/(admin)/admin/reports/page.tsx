import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminReportsPage() {
  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">Reports</h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Report records (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Nguồn: `/api/admin/reports`. Lọc theo report_type, report_level và
          timeline. Không hiển thị nội dung nhạy cảm trong admin UI nếu chưa cần.
        </CardContent>
      </Card>
    </div>
  );
}

