"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { RadarChart12 } from "@/components/charts/RadarChart12";
import { Button } from "@/components/ui/button";
import { free7Sections, full22Sections, type ReportSection } from "@/lib/reports/templates";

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

const radarValues = [0.78, 0.72, 0.64, 0.81, 0.45, 0.70, 0.58, 0.62, 0.6, 0.74, 0.52, 0.66];

function getReportLevel(reportId: string): "free" | "full" {
  return reportId.includes("free") ? "free" : "full";
}

export default function ReportDetailPage({
  params,
  searchParams
}: {
  params: { report_id: string };
  searchParams?: { level?: string };
}) {
  const search = useSearchParams();
  const reportId = params.report_id;
  const levelParam = String(search?.get("level") ?? searchParams?.level ?? "").toLowerCase();
  const reportLevel =
    levelParam === "free" || levelParam === "full"
      ? (levelParam as "free" | "full")
      : getReportLevel(reportId);
  const [visibleSections, setVisibleSections] = React.useState<ReportSection[]>(
    reportLevel === "free" ? free7Sections : full22Sections
  );

  React.useEffect(() => {
    let cancelled = false;
    const resolveAndLoad = async () => {
      let email = "";
      try {
        const meRes = await fetch("/api/session/me");
        const meBody = await meRes.json();
        email = String(meBody?.data?.email ?? "");
      } catch {
        // ignore
      }

      if (!email) {
        if (!cancelled) {
          setVisibleSections(reportLevel === "free" ? free7Sections : full22Sections);
        }
        return;
      }
      try {
        const res = await fetch("/api/reports/detail", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email, report_id: reportId })
        });
        const body = await res.json();
        if (body?.ok && body?.data?.report) {
          const report = body.data.report as {
            report_level?: "free" | "full";
            report_json?: { sections?: ReportSection[] };
          };
          const sections = report.report_json?.sections;
          if (Array.isArray(sections) && sections.length > 0) {
            if (!cancelled) setVisibleSections(sections as ReportSection[]);
            return;
          }
          const level = report.report_level ?? reportLevel;
          if (!cancelled) setVisibleSections(level === "free" ? free7Sections : full22Sections);
          return;
        }
      } catch {
        // fallback below
      }
      if (!cancelled) {
        setVisibleSections(reportLevel === "free" ? free7Sections : full22Sections);
      }
    };

    resolveAndLoad();

    return () => {
      cancelled = true;
    };
  }, [reportId, reportLevel]);

  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <header className="mb-4">
        <h1 className="text-[22px] font-semibold text-slate-900">
          Trader Identity Report
        </h1>
        <p className="mt-1 text-[13px] text-slate-600">
          Mức truy cập: {reportLevel === "free" ? "Free" : "Full"}
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {visibleSections.map((section, idx) => {
          const unlocked = true;
          return (
            <Card key={section.key}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[16px] font-semibold text-slate-900">
                    {section.title}
                  </h2>
                </div>
              </CardHeader>
              <CardContent>
                {idx === 1 ? (
                  <div className={unlocked ? "" : "filter blur-[2px] pointer-events-none select-none"}>
                    <RadarChart12 values={radarValues} labels={radarLabels} size={300} />
                  </div>
                ) : (
                  <div className={unlocked ? "text-[15px] text-slate-700 leading-relaxed" : "filter blur-[2px] pointer-events-none select-none"}>
                    {section.content}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {reportLevel === "free" ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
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

      {reportLevel === "full" ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
          <Link href="/login" className="block">
            <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
              Đăng nhập hệ thống
            </Button>
          </Link>
          <p className="mt-3 text-center text-[13px] text-slate-500">
            Đăng nhập để xem lại kết quả bất cứ lúc nào.
          </p>
          <p className="mt-1 text-center text-[13px] text-slate-500">
            Khám phá Trader Operating System dashboard.
          </p>
          <p className="mt-1 text-center text-[13px] text-slate-500">
            Giúp bạn giao dịch tốt hơn mỗi ngày.
          </p>
        </div>
      ) : null}
    </div>
  );
}

