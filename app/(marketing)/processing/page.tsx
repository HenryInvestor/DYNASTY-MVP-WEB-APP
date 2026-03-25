"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { LandingShell } from "@/components/landing/LandingShell";

const processingLines = [
  "Đang phân tích nền tảng quyết định...",
  "Đang nhận diện cấu trúc hành vi...",
  "Đang hiệu chỉnh chu kỳ hiệu suất...",
  "Đang tổng hợp hồ sơ trí tuệ..."
];

export default function ProcessingPage() {
  const router = useRouter();
  const params = useSearchParams();
  const input = params.get("input");

  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    const t0 = window.setTimeout(() => setIdx(1), 500);
    const t1 = window.setTimeout(() => setIdx(2), 1300);
    const t2 = window.setTimeout(() => setIdx(3), 2200);
    const done = window.setTimeout(() => {
      // MVP: chuyển tới free report skeleton.
      router.push("/free-report");
    }, 3200);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(done);
    };
  }, [router, input]);

  return (
    <LandingShell>
      <div className="flex flex-col gap-5 pt-2">
        <h1 className="text-[20px] font-semibold text-slate-900">
          Đang xử lý...
        </h1>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-[16px] font-medium text-slate-900">
            {processingLines[idx]}
          </p>
          <p className="mt-3 text-[13px] text-slate-500">
            Chúng tôi không dùng biểu đồ siêu hình. Bạn sẽ nhận nội dung diễn giải trung tính.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full w-[35%] animate-pulse rounded-full bg-slate-900/70"
              style={{ animationDuration: "1.8s" }}
            />
          </div>
          <p className="text-[13px] text-slate-500">
            Thời gian dự kiến: 2–4 giây
          </p>
        </div>
      </div>
    </LandingShell>
  );
}

