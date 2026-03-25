export type ReportSection = {
  key: string;
  title: string;
  content: string;
};

export const free7Sections: ReportSection[] = [
  { key: "a1", title: "1. Trader Identity (Interpreted)", content: "Tóm tắt cấu trúc ra quyết định và cách bạn vận hành trong điều kiện nhiễu." },
  { key: "a2", title: "2. Radar Chart (12 dimensions)", content: "Bức tranh tổng quan về các chiều nhận thức và kỷ luật." },
  { key: "a3", title: "3. Decision Style Snapshot", content: "Xu hướng ưu tiên độ rõ ngữ cảnh trước khi hành động." },
  { key: "a4", title: "4. Risk Behavior Pattern", content: "Cách bạn phản ứng với rủi ro trong các pha thắng/thua." },
  { key: "a5", title: "5. Timing Sensitivity Snapshot", content: "Nhạy với các khoảng thời gian có cấu trúc tốt hơn." },
  { key: "a6", title: "6. Strategy Compatibility Hint", content: "Khung chiến lược phù hợp với cách bạn quản trị rủi ro và kích hoạt." },
  { key: "a7", title: "7. Cognitive Edge Summary", content: "Điểm mạnh nhận thức giúp bạn giữ tính nhất quán." }
];

export const full22Sections: ReportSection[] = [
  ...free7Sections,
  { key: "b1", title: "8. Behavior Correction Layer", content: "Những điều chỉnh hành vi nên ưu tiên để giảm sai lệch trong stress." },
  { key: "b2", title: "9. Decision Bias Map", content: "Nhận diện thiên hướng và cách nó ảnh hưởng đến chất lượng quyết định." },
  { key: "b3", title: "10. Execution Stability", content: "Độ ổn định khi thực thi: kỷ luật, độ trễ, và tính nhất quán." },
  { key: "b4", title: "11. Opportunity Windows", content: "Những khung cơ hội có lợi cho cấu trúc ra quyết định của bạn." },
  { key: "c1", title: "12. Strategy Library Alignment", content: "Đề xuất khung chiến lược tham chiếu theo cấu trúc bạn phù hợp." },
  { key: "c2", title: "13. Risk Logic Review", content: "Đánh giá cách bạn áp dụng logic rủi ro trong các tình huống khác nhau." },
  { key: "c3", title: "14. Timing Calibration Notes", content: "Ghi chú hiệu chỉnh thời điểm để giảm hành động khi nhiễu tăng." },
  { key: "d1", title: "15. Learning Feed", content: "Tóm tắt những bài học nên theo dõi theo tuần và theo giai đoạn." },
  { key: "d2", title: "16. Future Modules Placeholder", content: "Nơi hệ thống mở rộng: graph evolution, memory layer, và các báo cáo khác." },
  { key: "e1", title: "17. Performance Summary", content: "Tổng hợp hiệu suất dưới góc nhìn cấu trúc hành vi." },
  { key: "e2", title: "18. Stress Response Framework", content: "Cách bạn giảm rủi ro khi điều kiện thay đổi nhanh." },
  { key: "e3", title: "19. Consistency Controls", content: "Kiểm soát yếu tố gây dao động: kỳ vọng, tần suất, và độ tự tin." },
  { key: "f1", title: "20. Data Sources & Confidence", content: "Nguồn dữ liệu và mức tin cậy của diễn giải." },
  { key: "f2", title: "21. Change Log", content: "Nhật ký cập nhật hồ sơ theo thời gian." },
  { key: "f3", title: "22. Next Review Plan", content: "Gợi ý nhịp xem xét lại hồ sơ để nâng độ ổn định." }
];

