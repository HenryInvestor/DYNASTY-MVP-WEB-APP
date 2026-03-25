"use client";

import * as React from "react";
import Link from "next/link";

import { LandingShell } from "@/components/landing/LandingShell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function BlurredModule({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="text-[14px] font-semibold text-slate-900">{title}</div>
      <div className="mt-2 filter blur-[2px] select-none">
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="mt-2 h-4 w-5/6 rounded bg-slate-100" />
        <div className="mt-2 h-4 w-4/6 rounded bg-slate-100" />
      </div>
    </div>
  );
}

export default function RevealPage() {
  return (
    <LandingShell>
      <div className="flex flex-col gap-5">
        <section>
          <h1 className="text-[22px] font-semibold text-slate-900">
            Khám phá toàn bộ Trader Identity của bạn
          </h1>
          <p className="mt-2 text-[15px] text-slate-700 leading-relaxed">
            Bạn không giao dịch sai…
            <br />
            Bạn chỉ đang giao dịch không đúng nền tảng của mình.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-[16px] font-semibold text-slate-900">
            3 điểm nhận diện nhanh
          </div>
          <div className="mt-3 flex flex-col gap-2 text-[15px] text-slate-700 leading-relaxed">
            <div>• Bạn có xu hướng ưu tiên xác nhận trước khi vào lệnh</div>
            <div>• Độ ổn định hiệu suất phụ thuộc vào cấu trúc thị trường</div>
            <div>• Khả năng giữ lệnh tốt hơn khi tín hiệu rõ ràng</div>
          </div>
        </section>

        <div className="flex flex-col gap-3">
          <BlurredModule title="Hồ sơ quyết định" />
          <BlurredModule title="Chu kỳ hiệu suất" />
          <BlurredModule title="Mô thức hành vi" />
          <BlurredModule title="Độ phù hợp chiến lược" />
        </div>

        <div className="mt-1">
          <Link href="/unlock">
            <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
              Mở khóa hồ sơ đầy đủ
            </Button>
          </Link>
          <p className="mt-2 text-center text-[13px] text-slate-500">
            Kết quả hiển thị trong 10 giây
          </p>
        </div>
      </div>
    </LandingShell>
  );
}

