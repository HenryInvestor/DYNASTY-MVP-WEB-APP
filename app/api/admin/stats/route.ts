import { fail, ok } from "@/lib/api/response";
import { requireAdminAccess } from "@/lib/auth/admin";

export async function POST() {
  try {
    const unauthorized = requireAdminAccess();
    if (unauthorized) return unauthorized;

    // MVP skeleton: trả dữ liệu placeholder.
    return Response.json(
      ok({
        totalUsers: 1234,
        conversionRate: 0.032,
        scanToPurchaseRatio: 0.18,
        revenue: 245000000,
        mrr: 82000000,
        affiliateRevenuePercent: 12.4,
        topAffiliates: [],
        reportGenerationStats: { total: 120, free: 90, full: 30 },
        aiUsageStats: { totalRequests: 340, last7Days: 110 },
        systemActivityLogs: [],
        chartGenerationFrequency: { perDayAvg: 6.2 },
        userIntelligenceGrowthMetrics: { weeklyAvg: 0.07 }
      })
    );
  } catch (e) {
    return Response.json(
      fail({
        code: "ADMIN_STATS_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

