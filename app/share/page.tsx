"use client";

import * as React from "react";
import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function buildShareText(referralCode: string) {
  return `Mình vừa hoàn thành Free Trader Identity trên TRADER OS. Bạn có thể scan tại: ${window.location.origin}/?ref=${referralCode}`;
}

export default function ShareLandingPage() {
  const [referralCode, setReferralCode] = React.useState("");
  const [shareLink, setShareLink] = React.useState("");

  React.useEffect(() => {
    const code =
      window.localStorage.getItem("pending_referral_code") || "TRDR0001";
    setReferralCode(code);
    setShareLink(`${window.location.origin}/?ref=${code}`);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
    } catch {
      // silent
    }
  };

  const openShare = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-dvh bg-white">
      <main className="mx-auto w-full max-w-md px-3 pb-24 pt-6">
        <div className="flex flex-col gap-4">
          <section>
            <h1 className="text-[22px] font-semibold leading-snug text-slate-900">
              Tài khoản đã được tạo
            </h1>
            <p className="mt-2 text-[15px] text-slate-700 leading-relaxed">
              Bạn có thể xem lại kết quả bất cứ lúc nào (nút xem lại tại góc
              trên, bên phải).
              <br />
              Chia sẻ để nhiều người biết Trader DNA của bạn.
            </p>
          </section>

          <Card>
            <CardHeader>
              <h2 className="text-[16px] font-semibold text-slate-900">
                Share Trader Identity
              </h2>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Input value={shareLink} readOnly />
              <Button
                className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                onClick={copyLink}
              >
                Copy link
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="h-11 rounded-xl"
                  onClick={() =>
                    openShare(
                      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        buildShareText(referralCode)
                      )}`
                    )
                  }
                >
                  Twitter
                </Button>
                <Button
                  variant="outline"
                  className="h-11 rounded-xl"
                  onClick={() =>
                    openShare(
                      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        shareLink
                      )}`
                    )
                  }
                >
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  className="h-11 rounded-xl"
                  onClick={() =>
                    openShare(
                      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        shareLink
                      )}`
                    )
                  }
                >
                  LinkedIn
                </Button>
                <Link href={`/share/${referralCode}`}>
                  <Button variant="outline" className="h-11 w-full rounded-xl">
                    Xem trang share
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-2">
            <Link href="/free-report">
              <Button variant="outline" className="h-11 w-full rounded-xl">
                Xem lại Free Report
              </Button>
            </Link>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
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
          </div>
        </div>
      </main>
    </div>
  );
}

