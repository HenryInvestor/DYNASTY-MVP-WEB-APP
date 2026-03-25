"use client";

import * as React from "react";
import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ReportLibraryPage() {
  const [hasFullReport, setHasFullReport] = React.useState(false);
  const [reportItems, setReportItems] = React.useState<
    Array<{ id: string; report_type: string; report_level: "free" | "full" }>
  >([]);

  React.useEffect(() => {
    (async () => {
      let email = "";
      try {
        const meRes = await fetch("/api/session/me");
        const meBody = await meRes.json();
        email = String(meBody?.data?.email ?? "");
      } catch {
        // ignore
      }

      if (!email) {
        setHasFullReport(false);
        setReportItems([
          { id: "r_free_1", report_type: "Free Report", report_level: "free" }
        ]);
        return;
      }
      try {
        const res = await fetch("/api/reports/list", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email })
        });
        const body = await res.json();
        if (body?.ok && body?.data) {
          const rows = (body.data.reports ?? []) as Array<{
            id: string;
            report_type: string;
            report_level?: "free" | "full";
          }>;
          const mapped = rows
            .filter((r) => r.report_level === "free" || r.report_level === "full")
            .map((r) => ({
              id: r.id,
              report_type: r.report_type || (r.report_level === "full" ? "Full Report" : "Free Report"),
              report_level: (r.report_level as "free" | "full")
            }));
          if (mapped.length > 0) {
            setReportItems(mapped);
            setHasFullReport(mapped.some((r) => r.report_level === "full"));
          } else {
            setReportItems([
              { id: "r_free_1", report_type: "Free Report", report_level: "free" }
            ]);
            setHasFullReport(false);
          }
          return;
        }
      } catch {
        // fallback below
      }
      setHasFullReport(false);
      setReportItems([
        { id: "r_free_1", report_type: "Free Report", report_level: "free" }
      ]);
    })();
  }, []);

  return (
    <div className="flex flex-col gap-4 px-3 pb-24 pt-4 max-w-md mx-auto">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">Report Library</h1>
      <p className="text-[14px] text-slate-600">
        Danh sách các báo cáo bạn có quyền truy cập.
      </p>

      <div className="grid gap-3">
        {reportItems.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[16px] font-semibold text-slate-900">
                  {r.report_type}
                </h2>
                <span className="text-[12px] rounded-full border border-slate-200 px-2 py-1 text-slate-600">
                  {r.report_level.toUpperCase()}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Link href={`/report/${r.id}?level=${r.report_level}`}>
                <Button className="h-11 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
                  Mở báo cáo
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {!hasFullReport ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-[15px] font-semibold leading-relaxed text-slate-900">
            Bạn mới chỉ xem 30% bức tranh
          </p>
          <p className="mt-2 text-[17px] font-semibold leading-snug text-slate-900">
            Full Report gồm 22 lớp phân tích sâu:
          </p>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-slate-700">
            <li>• Vì sao bạn có lúc trade rất tốt… nhưng không giữ được phong độ</li>
            <li>• Điều gì khiến bạn phá kỷ luật đúng ngay thời điểm quan trọng</li>
            <li>• Pattern hành vi lặp lại nhiều năm mà bạn chưa nhận ra</li>
            <li>• Khi nào bạn nên tăng size — và khi nào nên đứng ngoài</li>
            <li>• Điều đang âm thầm bào mòn performance của bạn</li>
          </ul>
          <p className="mt-5 text-center text-[18px] font-bold uppercase tracking-[0.02em] leading-snug text-slate-900">
            <span className="block whitespace-nowrap">
              CHIẾN LƯỢC GIAO DỊCH PHÙ HỢP NHẤT
            </span>
            <span className="block whitespace-nowrap">
              VỚI NỀN TẢNG CỦA BẠN
            </span>
          </p>
          <Link href="/checkout" className="mt-4 block">
            <Button className="h-12 w-full rounded-[14px] bg-slate-900 font-semibold text-white hover:bg-slate-800">
              Mở khóa Full Report
            </Button>
          </Link>
          <p className="mt-2 text-center text-[13px] text-slate-500/70">
            Truy cập đầy đủ ngay. Kết quả trong 10 giây
          </p>
        </div>
      ) : null}
    </div>
  );
}

