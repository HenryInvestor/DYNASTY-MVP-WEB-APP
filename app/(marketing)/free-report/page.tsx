"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { LandingShell } from "@/components/landing/LandingShell";
import { RadarChart12 } from "@/components/charts/RadarChart12";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const defaultRadarLabels = [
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

export default function FreeReportPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");

  // Skeleton: dữ liệu giả lập. Sau này lấy từ `/api/openai/scan` và lưu vào DB.
  const radarValues = [0.78, 0.72, 0.64, 0.81, 0.45, 0.70, 0.58, 0.62, 0.60, 0.74, 0.52, 0.66];

  return (
    <LandingShell>
      <div className="flex flex-col gap-4">
        <section>
          <h1 className="text-[20px] font-semibold text-slate-900">
            Trader Archetype (Free Report)
          </h1>
          <p className="mt-2 text-[15px] text-slate-700 leading-relaxed">
            Tóm tắt nhanh về cấu trúc ra quyết định của bạn dựa trên thông tin đầu vào.
          </p>
        </section>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              1) Trader Archetype
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            Bạn có xu hướng ra quyết định theo cấu trúc: ưu tiên độ rõ ngữ cảnh và kỷ luật
            kích hoạt. Trong stress, bạn có thể trở nên thận trọng hơn để giảm rủi ro.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              2) Radar Chart (12 dimensions)
            </h2>
          </CardHeader>
          <CardContent>
            <RadarChart12 labels={defaultRadarLabels} values={radarValues} size={320} />
          </CardContent>
        </Card>

        <div className="grid gap-3">
          <Card>
            <CardHeader>
              <h2 className="text-[16px] font-semibold text-slate-900">
                3) Decision Style Snapshot
              </h2>
            </CardHeader>
            <CardContent className="text-[15px] text-slate-700 leading-relaxed">
              Bạn có xu hướng phân tích kỹ trước khi vào lệnh, và ưu tiên kế hoạch có bước kiểm soát rủi ro.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-[16px] font-semibold text-slate-900">
                4) Risk Behavior Pattern
              </h2>
            </CardHeader>
            <CardContent className="text-[15px] text-slate-700 leading-relaxed">
              Mức chấp nhận rủi ro có xu hướng thay đổi sau chuỗi thắng/thua, nhưng bạn ổn định hơn khi thị trường có cấu trúc rõ ràng.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-[16px] font-semibold text-slate-900">
                5) Timing Sensitivity Snapshot
              </h2>
            </CardHeader>
            <CardContent className="text-[15px] text-slate-700 leading-relaxed">
              Hiệu suất tốt hơn trong khung thời điểm mà tín hiệu rõ ràng, và giảm khi ngữ cảnh nhiễu kéo dài.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-[16px] font-semibold text-slate-900">
                6) Strategy Compatibility Hint
              </h2>
            </CardHeader>
            <CardContent className="text-[15px] text-slate-700 leading-relaxed">
              Hợp với các cấu trúc chiến lược nhấn vào điều kiện kích hoạt + kỷ luật quản trị rủi ro trước khi ra quyết định.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-[16px] font-semibold text-slate-900">
                7) Cognitive Edge Summary
              </h2>
            </CardHeader>
            <CardContent className="text-[15px] text-slate-700 leading-relaxed">
              Điểm mạnh nhận thức của bạn là giữ tính nhất quán: bạn bám vào kế hoạch khi tín hiệu đúng cấu trúc.
            </CardContent>
          </Card>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-[18px] font-semibold text-slate-900">
            Tạo tài khoản để lưu và xem lại kết quả
          </h2>
          <p className="mt-2 text-[14px] text-slate-600">
            Chỉ cần email. Sau khi tạo tài khoản, bạn có thể share hồ sơ lên các nền tảng.
          </p>

          <div className="mt-4 flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
              />
            </div>
            <Button
              className="h-12 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
              disabled={!email.trim()}
              onClick={() => {
                const encoded = encodeURIComponent(email.trim());
                router.push(`/create-account?email=${encoded}`);
              }}
            >
              Tiếp tục
            </Button>
            <p className="text-[13px] text-slate-500">
              Lưu kết quả • Chia sẻ nhanh • Tăng lan tỏa tự nhiên
            </p>
          </div>
        </section>
      </div>
    </LandingShell>
  );
}

