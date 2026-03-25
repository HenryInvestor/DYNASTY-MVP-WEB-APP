"use client";

import Link from "next/link";

import { LandingShell } from "@/components/landing/LandingShell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function UnlockPage() {
  return (
    <LandingShell>
      <div className="flex flex-col gap-4">
        <section>
          <h1 className="text-[22px] font-semibold text-slate-900">
            Mở khóa hồ sơ trí tuệ giao dịch
          </h1>
          <p className="mt-2 text-[15px] text-slate-700 leading-relaxed">
            hiểu rõ cách bạn ra quyết định
            <br />
            cải thiện độ ổn định hiệu suất
          </p>
        </section>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Nội dung bạn sẽ nhận
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            Báo cáo đầy đủ theo cấu trúc: Identity, Decision, Timing, Behavior, Strategy
            và các lớp tiến hóa qua thời gian.
          </CardContent>
        </Card>

        <div>
          <Link href="/checkout">
            <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
              Nhận báo cáo đầy đủ
            </Button>
          </Link>
          <p className="mt-2 text-center text-[13px] text-slate-500">
            Xác nhận mua hàng để mở khóa
          </p>
        </div>
      </div>
    </LandingShell>
  );
}

