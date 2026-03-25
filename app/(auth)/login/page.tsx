"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { LandingShell } from "@/components/landing/LandingShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ApiResponse } from "@/lib/api/response";

const emailSchema = z.string().email();

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const onSend = async () => {
    const parsed = emailSchema.safeParse(email.trim());
    if (!parsed.success) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const res = await fetch("/api/auth/magic-link", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: parsed.data })
    });
    const body = (await res.json()) as ApiResponse<{ redirectUrl?: string }>;
    if (!body.ok) {
      setStatus("error");
      return;
    }
    await fetch("/api/session/set", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: parsed.data })
    });
    setStatus("sent");
    // Magic link handles session; skeleton route chuyển sang dashboard.
    // Trong MVP thật, redirect sẽ do Supabase xử lý.
    router.push("/dashboard");
  };

  const continueInTestMode = async () => {
    const testEmail = emailSchema.safeParse(email.trim()).success
      ? email.trim()
      : "test@traderos.local";
    await fetch("/api/session/set", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: testEmail })
    });
    // Demo escape hatch: set session rồi vào dashboard.
    router.push("/dashboard");
  };

  return (
    <LandingShell>
      <div className="flex flex-col gap-4">
        <h1 className="text-[20px] font-semibold text-slate-900">
          Đăng nhập Trader OS
        </h1>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="loginEmail">Email</Label>
            <Input
              id="loginEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <Button
            className="mt-4 h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            onClick={onSend}
            disabled={status === "sending" || !email.trim()}
          >
            {status === "sending" ? "Đang gửi..." : "Gửi magic link"}
          </Button>
          <Button
            variant="outline"
            className="mt-2 h-12 w-full rounded-xl"
            onClick={continueInTestMode}
          >
            Vào thẳng dashboard (test)
          </Button>
          <p className="mt-2 text-[12px] text-slate-500">
            Chế độ demo: bỏ qua xác thực email để test product flow.
          </p>
          {status === "error" ? (
            <p className="mt-2 text-[13px] text-red-600">
              Vui lòng nhập email hợp lệ.
            </p>
          ) : null}
          {status === "sent" ? (
            <p className="mt-2 text-[13px] text-slate-600">
              Đã gửi magic link. Nếu chưa thấy, kiểm tra spam.
            </p>
          ) : null}
        </div>
      </div>
    </LandingShell>
  );
}

