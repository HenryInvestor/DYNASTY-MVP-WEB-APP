"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { LandingShell } from "@/components/landing/LandingShell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CheckoutPage() {
  const router = useRouter();
  const [processing, setProcessing] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/session/me");
        const body = await res.json();
        const sessionEmail = String(body?.data?.email ?? "");
        if (sessionEmail) {
          setEmail(sessionEmail);
          return;
        }
      } catch {
        // ignore
      }
    })();
  }, []);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const needsRegisterFirst = !isEmailValid;

  const saveAccountEmail = async () => {
    if (!isEmailValid) {
      setEmailError("Vui lòng nhập email hợp lệ trước khi thanh toán.");
      return false;
    }

    setEmailError("");
    try {
      const res = await fetch("/api/checkout/register-account", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim() })
      });
      const body = await res.json();
      if (!res.ok || !body?.ok) {
        setEmailError("Không thể lưu email đăng ký. Vui lòng thử lại.");
        return false;
      }

      await fetch("/api/session/set", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim() })
      });
      return true;
    } catch {
      setEmailError("Không thể lưu email đăng ký. Vui lòng thử lại.");
      return false;
    }
  };

  const proceedPayment = async () => {
    setProcessing(true);
    const saved = await saveAccountEmail();
    if (!saved) {
      setProcessing(false);
      return;
    }

    try {
      await fetch("/api/reports/create-full", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim() })
      });
    } catch {
      // Silent fallback in demo mode
    }

    await new Promise((r) => setTimeout(r, 1200));
    // Skeleton: điều hướng tới báo cáo full mẫu.
    router.push("/report/r_full_1");
  };

  return (
    <LandingShell>
      <div className="flex flex-col gap-4">
        <section>
          <h1 className="text-[22px] font-semibold text-slate-900">
            Mở khoá Full Report
          </h1>
        </section>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Hoàn tất thông tin trước khi thanh toán
            </h2>
            <p className="mt-1 text-[13px] text-slate-600">
              Hệ thống cần email đăng ký để lưu kết quả và đồng bộ báo cáo.
            </p>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="checkoutEmail">Email tài khoản</Label>
              <Input
                id="checkoutEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              {needsRegisterFirst ? (
                <p className="text-[13px] text-amber-700">
                  Bạn chưa đăng ký tài khoản. Vui lòng nhập email trước khi thanh toán.
                </p>
              ) : (
                <p className="text-[13px] text-slate-500">
                  Email đã sẵn sàng để lưu tài khoản và report.
                </p>
              )}
              {emailError ? (
                <p className="text-[13px] text-red-600">{emailError}</p>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Button
                className="h-12 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                disabled={processing}
                onClick={proceedPayment}
              >
                Thanh toán (Stripe - demo)
              </Button>
              <Button
                variant="outline"
                className="h-12 rounded-xl"
                disabled={processing}
                onClick={proceedPayment}
              >
                Thanh toán (VNPay - demo)
              </Button>
            </div>

            <p className="text-[13px] text-slate-500 leading-relaxed">
              Sau thanh toán thành công, bạn sẽ được chuyển tới trang báo cáo
              đầy đủ.
            </p>

            <Link href="/login" className="text-center text-[13px] text-slate-600 underline underline-offset-4">
              Đăng nhập hệ thống
            </Link>
          </CardContent>
        </Card>
      </div>
    </LandingShell>
  );
}

