"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const emailSchema = z.string().email();

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  const nextPath = searchParams.get("next") || "/admin";

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h1 className="text-[20px] font-semibold text-slate-900">Admin Login</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Đăng nhập khu vực quản trị bằng email đã được cấp quyền admin.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Label htmlFor="adminEmail">Email admin</Label>
          <Input
            id="adminEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@company.com"
          />
        </div>
        <Button
          className="mt-4 h-11 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800"
          disabled={status === "loading"}
          onClick={async () => {
            const parsed = emailSchema.safeParse(email.trim());
            if (!parsed.success) {
              setStatus("error");
              setErrorMessage("Vui lòng nhập email hợp lệ.");
              return;
            }
            try {
              setStatus("loading");
              setErrorMessage("");
              const res = await fetch("/api/admin/auth/login", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ email: parsed.data })
              });
              const body = await res.json();
              if (!res.ok || !body?.ok) {
                setStatus("error");
                setErrorMessage("Email chưa có quyền admin.");
                return;
              }
              router.push(nextPath);
            } catch {
              setStatus("error");
              setErrorMessage("Không thể đăng nhập admin. Vui lòng thử lại.");
            } finally {
              setStatus("idle");
            }
          }}
        >
          {status === "loading" ? "Đang đăng nhập..." : "Đăng nhập Admin"}
        </Button>
        {errorMessage ? (
          <p className="mt-2 text-[13px] text-red-600">{errorMessage}</p>
        ) : null}
      </div>
    </div>
  );
}
