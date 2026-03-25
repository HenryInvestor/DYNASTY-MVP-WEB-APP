import type { BaseStrategy, StrategyDefinition } from "./base-strategy";

/**
 * Bernd Skorupinski strategy framework (reference decision structure).
 * MVP: lưu dưới dạng thông tin cấu trúc để Trader OS có thể mở rộng thư viện chiến lược sau này.
 */
export class BerndSkorupinskiStrategy implements BaseStrategy {
  getDefinition(): StrategyDefinition {
    return {
      key: "bernd_skorupinski",
      name: "Bernd Skorupinski (Reference Framework)",
      description:
        "Khung tham chiếu để cấu trúc hóa tư duy vào lệnh/ra lệnh theo điều kiện thị trường, nhấn vào quy trình ra quyết định và quản trị rủi ro.",
      marketPhilosophy: [
        "Ưu tiên bối cảnh thị trường rõ ràng để giảm nhiễu quyết định.",
        "Tách biệt 'tín hiệu' với 'kế hoạch rủi ro' ngay từ đầu.",
        "Theo dõi sự phù hợp giữa hành vi trader và cách khung ra quyết định vận hành."
      ],
      entryLogic: {
        intent: "Tạo bộ tiêu chí vào lệnh theo trạng thái thị trường và kỷ luật kích hoạt.",
        rules: [
          "Xác định điều kiện thị trường trước khi tìm điểm vào.",
          "Chỉ kích hoạt khi ngữ cảnh phù hợp với quy tắc kích hoạt.",
          "Luôn đi kèm kế hoạch rủi ro (không quyết định rời rạc)."
        ]
      },
      exitLogic: {
        intent: "Thoát lệnh theo cấu trúc quản trị rủi ro và thời điểm điều chỉnh.",
        rules: [
          "Thoát theo mức rủi ro đã định nghĩa trước.",
          "Tối ưu việc thoát theo sự thay đổi ngữ cảnh (không bám cảm xúc).",
          "Có bước kiểm soát khi thị trường chuyển pha."
        ]
      },
      riskLogic: {
        risk_orientation: "balanced",
        risk_controls: [
          "Giới hạn rủi ro theo mỗi lần kích hoạt.",
          "Thiết lập kịch bản thoát khi điều kiện không còn đúng.",
          "Theo dõi biến động để điều chỉnh mức chấp nhận rủi ro."
        ]
      },
      marketConditionMapping: {
        trend_clear: "Tập trung vào cấu trúc theo hướng xu hướng; ưu tiên tín hiệu ít nhiễu.",
        range_unclear: "Giảm trọng số 'tín hiệu'; yêu cầu ngữ cảnh xác nhận mạnh hơn.",
        volatility_spike:
          "Chú trọng kiểm soát rủi ro theo biến động; tránh quyết định vội.",
        breakout_active:
          "Kích hoạt theo điều kiện kích hoạt đã định nghĩa; quản trị rủi ro đồng thời.",
        chop_sideways: "Ưu tiên kế hoạch thoát rõ ràng; tránh quá mức tự tin."
      },
      timeAlignmentLogic: [
        "Chỉ ưu tiên thời điểm khi hệ thống nhận thấy độ rõ ngữ cảnh cao.",
        "Tách 'khung thời gian quan sát' khỏi 'khung kích hoạt quyết định'."
      ],
      behaviorCompatibilityNotes: {
        behavior_signals: [
          "Phù hợp với trader có kỷ luật kích hoạt theo ngữ cảnh.",
          "Hợp với người quản trị rủi ro trước khi vào lệnh."
        ],
        stress_response_notes: [
          "Trong stress, tuân thủ kế hoạch thoát có sẵn để giảm hành động bốc đồng.",
          "Giảm hành vi over-adjustment khi điều kiện thị trường nhiễu."
        ]
      }
    };
  }
}

