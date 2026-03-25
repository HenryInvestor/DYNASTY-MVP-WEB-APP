"use client";

import * as React from "react";
import Link from "next/link";

import { RadarChart12 } from "@/components/charts/RadarChart12";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const radarLabels = [
  "risk stability",
  "execution discipline",
  "patience bandwidth",
  "decision clarity",
  "emotional volatility",
  "market structure affinity",
  "timing sensitivity",
  "confirmation tendency",
  "adaptability",
  "focus consistency",
  "drawdown sensitivity",
  "confidence stability"
];

const radarValues = [0.78, 0.72, 0.64, 0.81, 0.45, 0.70, 0.58, 0.62, 0.60, 0.74, 0.52, 0.66];

export default function DashboardHomePage() {
  const [hasFullReport, setHasFullReport] = React.useState(false);
  const [freeReportId, setFreeReportId] = React.useState("r_free_1");
  const [fullReportId, setFullReportId] = React.useState("r_full_1");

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
        return;
      }
      try {
        const res = await fetch("/api/reports/access", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email })
        });
        const body = await res.json();
        if (body?.ok && body?.data) {
          const data = body.data as {
            hasFullReport: boolean;
            freeReportId?: string | null;
            fullReportId?: string | null;
          };
          setHasFullReport(Boolean(data.hasFullReport));
          if (data.freeReportId) setFreeReportId(data.freeReportId);
          if (data.fullReportId) setFullReportId(data.fullReportId);
          return;
        }
      } catch {
        // fallback below
      }
      setHasFullReport(false);
    })();
  }, []);

  const reportHref = hasFullReport
    ? `/report/${fullReportId}?level=full`
    : `/report/${freeReportId}?level=free`;

  return (
    <>
      <div className="flex flex-col gap-4">
        <section>
          <h1 className="text-[22px] font-semibold text-slate-900">
            Trader OS
          </h1>
          <p className="mt-1 text-[14px] text-slate-600">
            Mở rộng hiểu biết về cách bạn ra quyết định theo thời gian.
          </p>
        </section>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              {hasFullReport
                ? "Full Report Snapshot"
                : "Free Report Snapshot (7 sections)"}
            </h2>
          </CardHeader>
          <CardContent>
            <RadarChart12 values={radarValues} labels={radarLabels} size={300} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              {hasFullReport ? "Tóm tắt từ Full Report" : "Tóm tắt từ Free Report"}
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            {hasFullReport
              ? "Bạn đã mở khóa đầy đủ 22 lớp phân tích. Tập trung vào execution stability, timing calibration và strategy compatibility để tối ưu hiệu suất theo chu kỳ."
              : "Bạn đang ở gói Free (7 sections). Hệ thống đã nhận diện các mô thức cốt lõi, bạn có thể mở khóa Full Report để xem toàn bộ lớp phân tích sâu."}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2">
          <Link href={reportHref}>
            <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
              Xem báo cáo của bạn
            </Button>
          </Link>
          <p className="text-center text-[13px] text-slate-500">
            {hasFullReport
              ? "Bạn đang xem full report trong hệ thống."
              : "Bạn sẽ xem lại đúng 7 phần Free Report trong hệ thống."}
          </p>
        </div>
      </div>
    </>
  );
}

