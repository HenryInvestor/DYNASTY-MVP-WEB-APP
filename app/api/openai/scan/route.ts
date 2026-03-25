import { openaiJson } from "@/lib/openai/client";
import { ok, fail } from "@/lib/api/response";
import type { ScanInput, ScanOutput } from "@/intelligence/types";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const input = body?.input as ScanInput | undefined;
    if (!input) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing input" }),
        { status: 400 }
      );
    }

    // 1) Fetch chart data from Supabase (black-box inputs).
    // MVP skeleton: chưa sinh được ZiWei/QiMen/TaiYi charts thật,
    // nên chỉ tạo payload placeholder để OpenAI diễn giải.
    const chartData = {
      charts: {
        ziwei: null,
        qimen: null,
        taiyi: null
      },
      input
    };

    // 2) Call OpenAI to generate interpreted neutral output.
    const system = [
      "Bạn là engine tạo báo cáo Trader OS.",
      "Không dùng thuật ngữ siêu hình/chiêm tinh.",
      "Không yêu cầu hoặc khẳng định dự đoán tương lai.",
      "Chỉ tạo output dạng JSON trung tính, phân tích cấu trúc quyết định, rủi ro, kỷ luật và chu kỳ.",
      "Báo cáo phải bằng tiếng Việt."
    ].join("\n");

    const user = [
      "Input người dùng:",
      JSON.stringify(input),
      "",
      "Chart data (black-box, không hiển thị trực tiếp):",
      JSON.stringify(chartData)
    ].join("\n");

    let scan: ScanOutput | null = null;
    try {
      const result = await openaiJson<any>({
        system,
        user,
        maxTokens: 1200
      });
      scan = result as ScanOutput;
    } catch {
      // Fallback nếu OpenAI chưa cấu hình để dev vẫn chạy được.
      scan = {
        reportLevel: "free",
        traderIdentity: { profileName: "Trader DNA - Free" },
        freeReport: {
          traderArchetype: "Interpreted Decision Structure",
          radar: {
            dimensions: [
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
            ],
            values: [0.78, 0.72, 0.64, 0.81, 0.45, 0.70, 0.58, 0.62, 0.6, 0.74, 0.52, 0.66]
          },
          decisionStyleSnapshot:
            "Bạn ưu tiên độ rõ ngữ cảnh trước khi kích hoạt hành động.",
          riskBehaviorPattern:
            "Trong chuỗi thắng/thua, mức chấp nhận rủi ro điều chỉnh theo cấu trúc thay vì cảm xúc.",
          timingSensitivitySnapshot:
            "Hiệu suất tốt hơn khi tín hiệu có cấu trúc và nhiễu thấp.",
          strategyCompatibilityHint:
            "Phù hợp các khung có điều kiện kích hoạt rõ ràng và kế hoạch rủi ro đi kèm.",
          cognitiveEdgeSummary:
            "Điểm mạnh là tính nhất quán: bám vào kế hoạch khi điều kiện đúng cấu trúc."
        },
        confidenceScore: 0.74,
        dataSources: ["manual_input", "ai_inference"]
      };
    }

    // 3) Store Free Report to `reports` table (optional MVP skeleton).
    try {
      // Không có user_id trong skeleton; trong production cần auth.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await supabaseServer.from("reports").insert({
        report_type: "Trader Identity Report",
        report_level: scan.reportLevel,
        report_json: scan,
        user_id: null
      } as any);
    } catch {
      // Ignore in MVP skeleton.
    }

    return Response.json(ok(scan));
  } catch (e) {
    return Response.json(
      fail({
        code: "SCAN_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

