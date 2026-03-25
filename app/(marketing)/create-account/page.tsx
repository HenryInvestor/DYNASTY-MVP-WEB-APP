"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";

import { LandingShell } from "@/components/landing/LandingShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const emailSchema = z.string().email();

export default function CreateAccountPage() {
  const router = useRouter();
  const params = useSearchParams();
  const rawEmail = params.get("email") ?? "";

  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "saving" | "error">(
    "idle"
  );

  React.useEffect(() => {
    try {
      const decoded = decodeURIComponent(rawEmail);
      setEmail(decoded);
    } catch {
      setEmail(rawEmail);
    }
  }, [rawEmail]);

  const buildReferralCode = (value: string) => {
    const base = value
      .split("@")[0]
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(0, 4);
    const suffix = Math.floor(1000 + Math.random() * 9000).toString();
    return `${base || "TRDR"}${suffix}`;
  };

  const continueWithoutMagicLink = async () => {
    const parsed = emailSchema.safeParse(email.trim());
    if (!parsed.success) {
      setStatus("error");
      return;
    }
    setStatus("saving");
    // MVP: lưu local để không gián đoạn flow; xác thực email xử lý ở bước sau.
    if (typeof window !== "undefined") {
      const referralCode = buildReferralCode(parsed.data);
      window.localStorage.setItem("pending_referral_code", referralCode);
    }

    try {
      await fetch("/api/session/set", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: parsed.data })
      });
      await fetch("/api/reports/ensure-free", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: parsed.data })
      });
    } catch {
      // Silent fallback for demo mode
    }
    router.push("/share");
  };

  return (
    <LandingShell>
      <div className="flex flex-col gap-4">
        <h1 className="text-[20px] font-semibold text-slate-900">
          Tạo tài khoản để lưu Trader Identity của bạn
        </h1>
        <p className="text-[15px] text-slate-700 leading-relaxed">
          Chỉ cần email để lưu hồ sơ và xem lại kết quả bất kỳ lúc nào.
        </p>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <Button
            className="mt-4 h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            onClick={continueWithoutMagicLink}
            disabled={status === "saving" || !email.trim()}
          >
            {status === "saving" ? "Đang lưu..." : "Tiếp tục"}
          </Button>
          <p className="mt-2 text-[12px] text-slate-500">
            Bước tiếp theo: chia sẻ hồ sơ để lan tỏa sản phẩm.
          </p>

          {status === "error" ? (
            <p className="mt-2 text-[13px] text-red-600">
              Email không hợp lệ. Vui lòng kiểm tra lại.
            </p>
          ) : null}
        </div>
      </div>
    </LandingShell>
  );
}

