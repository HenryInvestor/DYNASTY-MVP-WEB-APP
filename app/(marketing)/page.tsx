import Link from "next/link";
import { LandingShell } from "@/components/landing/LandingShell";
import { Button } from "@/components/ui/button";

export default function LandingHome() {
  return (
    <LandingShell>
      <div className="flex flex-col gap-5">
        <section className="mt-2">
          <h1 className="text-[22px] font-semibold leading-snug text-slate-900">
            Khám phá phong cách giao dịch thật sự của bạn
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-slate-700">
            Bạn không giao dịch sai…
            <br />
            Bạn chỉ đang giao dịch không đúng nền tảng của mình.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-[16px] font-medium text-slate-900">
            Chỉ mất 10 giây để biết:
          </p>
          <div className="mt-3 flex flex-col gap-2 text-[16px] text-slate-700">
            <div>• Bạn là kiểu trader nào</div>
            <div>• Bạn phù hợp với cấu trúc chiến lược nào</div>
          </div>
        </section>

        <div className="mt-2 flex flex-col gap-3">
          <Link href="/scan" aria-label="Scan Trader DNA">
            <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
              Scan Trader DNA
            </Button>
          </Link>
          <p className="text-center text-[13px] text-slate-500">
            Miễn phí • Kết quả trong 10 giây
          </p>
        </div>
      </div>
    </LandingShell>
  );
}

