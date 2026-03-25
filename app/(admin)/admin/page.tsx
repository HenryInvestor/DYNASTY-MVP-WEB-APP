"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type AdminStats = {
  totalUsers: number;
  conversionRate: number;
  scanToPurchaseRatio: number;
  revenue: number;
  mrr: number;
  affiliateRevenuePercent: number;
  reportGenerationStats: { total: number; free: number; full: number };
  aiUsageStats: { totalRequests: number; last7Days: number };
  chartGenerationFrequency: { perDayAvg: number };
  userIntelligenceGrowthMetrics: { weeklyAvg: number };
};

function fmtCurrency(v: number) {
  return new Intl.NumberFormat("vi-VN").format(v);
}

export default function AdminDashboardPage() {
  const [stats, setStats] = React.useState<AdminStats | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/stats", { method: "POST" });
        const body = await res.json();
        if (!cancelled && body?.ok && body?.data) {
          setStats(body.data as AdminStats);
        } else if (!cancelled && body?.data) {
          setStats(body.data as AdminStats);
        }
      } catch {
        // ignore
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">
        Founder Admin Dashboard
      </h1>
      <div className="grid grid-cols-2 gap-2">
        <Link href="/admin/affiliates">
          <Button variant="outline" className="h-10 w-full rounded-xl">
            Affiliates
          </Button>
        </Link>
        <Button
          variant="outline"
          className="h-10 w-full rounded-xl"
          onClick={async () => {
            await fetch("/api/admin/auth/logout", { method: "POST" });
            window.location.href = "/admin/login";
          }}
        >
          Đăng xuất Admin
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Total users</div>
            <div className="text-[18px] font-semibold text-slate-900">
              {stats ? stats.totalUsers : "—"}
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Conversion rate</div>
            <div className="text-[18px] font-semibold text-slate-900">
              {stats ? Math.round(stats.conversionRate * 10000) / 100 : "—"}%
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Revenue</div>
            <div className="text-[18px] font-semibold text-slate-900">
              {stats ? `${fmtCurrency(stats.revenue)}` : "—"}
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">MRR</div>
            <div className="text-[18px] font-semibold text-slate-900">
              {stats ? `${fmtCurrency(stats.mrr)}` : "—"}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Intelligence + Growth (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Chart generation freq:{" "}
          <span className="font-semibold text-slate-900">
            {stats ? `${stats.chartGenerationFrequency.perDayAvg}/day` : "—"}
          </span>
          <br />
          Weekly user intelligence growth:{" "}
          <span className="font-semibold text-slate-900">
            {stats ? `${stats.userIntelligenceGrowthMetrics.weeklyAvg}` : "—"}
          </span>
        </CardContent>
      </Card>

      <div className="grid gap-3">
        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Report generation stats
            </h2>
          </CardHeader>
          <CardContent className="text-[14px] text-slate-700 leading-relaxed">
            Total: {stats ? stats.reportGenerationStats.total : "—"} <br />
            Free: {stats ? stats.reportGenerationStats.free : "—"} <br />
            Full: {stats ? stats.reportGenerationStats.full : "—"}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              AI usage stats
            </h2>
          </CardHeader>
          <CardContent className="text-[14px] text-slate-700 leading-relaxed">
            Total requests: {stats ? stats.aiUsageStats.totalRequests : "—"} <br />
            Last 7 days: {stats ? stats.aiUsageStats.last7Days : "—"}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            System activity logs (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Nơi hiển thị hoạt động hệ thống: scan requests, sync jobs, report
          writes và payout changes. Skeleton: chưa render log thực.
        </CardContent>
      </Card>
    </div>
  );
}

