import { openaiJson } from "@/lib/openai/client";
import { fail, ok, type ApiResponse } from "@/lib/api/response";

type CoachRequestBody = {
  message: string;
  context: {
    identity?: unknown;
    decision?: unknown;
    behavior?: unknown;
    timing?: unknown;
    strategyCompatibility?: unknown;
  };
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CoachRequestBody;
    const message = String(body?.message ?? "").trim();
    if (!message) {
      return Response.json(
        fail({ code: "BAD_REQUEST", message: "Missing message" }),
        { status: 400 }
      );
    }

    const contextText = JSON.stringify(body?.context ?? {}, null, 2);

    const system = [
      "Bạn là AI Coach cho Trader OS.",
      "Ngôn ngữ: tiếng Việt, giọng điệu bình tĩnh, phân tích, chuyên nghiệp.",
      "Không cung cấp tín hiệu giao dịch trực tiếp, không khuyến nghị vào lệnh/ra lệnh.",
      "Trả lời theo hướng phản chiếu mô thức ra quyết định, nhận diện rủi ro, và gợi ý cách tổ chức quyết định.",
      "Dùng ngôn ngữ trung tính: mô thức, cấu trúc, rủi ro, kỷ luật, độ ổn định, chu kỳ.",
      "Nếu dữ liệu ngữ cảnh thiếu, hãy nói rõ và hỏi thêm 1-2 điểm."
    ].join("\n");

    const user = [
      "Ngữ cảnh cấu trúc (JSON):",
      contextText,
      "",
      "Tin nhắn người dùng:",
      message
    ].join("\n");

    const data = await openaiJson<{ content: string }>({
      system,
      user,
      maxTokens: 600
    });

    const res: ApiResponse<{ content: string }> = ok({ content: data.content });
    return Response.json(res);
  } catch (e) {
    return Response.json(
      fail({
        code: "COACH_ERROR",
        message: e instanceof Error ? e.message : "Unknown error"
      }),
      { status: 500 }
    );
  }
}

