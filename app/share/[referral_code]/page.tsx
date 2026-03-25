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

const radarValues = [0.68, 0.76, 0.58, 0.72, 0.52, 0.63, 0.55, 0.64, 0.6, 0.71, 0.49, 0.65];

export default function SharePage({
  params
}: {
  params: { referral_code: string };
}) {
  // MVP: skeleton. Ở production sẽ load trader archetype theo referral_code.
  const referralCode = params.referral_code;

  return (
    <div className="min-h-dvh bg-white px-3 pb-12 pt-5 max-w-md mx-auto">
      <header className="mb-4">
        <div className="text-[12px] text-slate-500">Trader Identity</div>
        <h1 className="text-[20px] font-semibold text-slate-900">
          Trader Archetype
        </h1>
      </header>

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Radar Chart (12 dimensions)
            </h2>
          </CardHeader>
          <CardContent>
            <RadarChart12 values={radarValues} labels={radarLabels} size={300} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Mô tả ngắn
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            Hồ sơ này cho thấy xu hướng ưu tiên kỷ luật kích hoạt, và phản ứng rủi ro
            ổn định hơn khi thị trường có cấu trúc rõ ràng.
          </CardContent>
        </Card>
      </div>

      <div className="mt-5">
        <Link href={`/scan?ref=${encodeURIComponent(referralCode)}`}>
          <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
            Scan Trader DNA
          </Button>
        </Link>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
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

      <p className="mt-3 text-[13px] text-slate-500 text-center">
        Trang chia sẻ nhằm giới thiệu trải nghiệm hệ thống. Không có biểu đồ
        siêu hình.
      </p>
    </div>
  );
}

