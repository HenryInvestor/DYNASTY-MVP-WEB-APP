"use client";

import * as React from "react";
import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
};

export default function CoachPage() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: "m0",
      role: "assistant",
      content:
        "Mình sẽ giúp bạn phản chiếu mô thức ra quyết định và quản trị rủi ro. Trước tiên, hãy mô tả tình huống bạn vừa trải qua (không cần kèm tín hiệu vào lệnh).",
      createdAt: Date.now()
    }
  ]);
  const [draft, setDraft] = React.useState("");
  const [sending, setSending] = React.useState(false);

  const send = async () => {
    const text = draft.trim();
    if (!text || sending) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: text,
      createdAt: Date.now()
    };
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setSending(true);

    try {
      const res = await fetch("/api/coach/message", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          message: text,
          context: {
            // MVP: placeholder context. Sau này map từ identity/decision/timing/behavior.
            identity: {},
            decision: {},
            behavior: {},
            timing: {}
          }
        })
      });
      const body = await res.json();
      const content =
        typeof body?.data?.content === "string"
          ? body.data.content
          : "Mình chưa xử lý được câu hỏi ngay lúc này.";

      const assistantMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: "assistant",
        content,
        createdAt: Date.now()
      };
      setMessages((m) => [...m, assistantMsg]);
    } catch {
      const assistantMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: "assistant",
        content: "Có lỗi xảy ra. Vui lòng thử lại sau.",
        createdAt: Date.now()
      };
      setMessages((m) => [...m, assistantMsg]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 pb-2">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">AI Coach</h1>

      <Card className="overflow-hidden">
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Chat phản chiếu quyết định
          </h2>
          <p className="mt-1 text-[13px] text-slate-500">
            Không cung cấp tín hiệu giao dịch trực tiếp. Tập trung vào phản ánh
            mô thức và quản trị rủi ro.
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex-1 overflow-auto rounded-lg bg-slate-50 p-3">
            <div className="flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.role === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      msg.role === "user"
                        ? "max-w-[85%] rounded-2xl bg-slate-900 px-3 py-2 text-white"
                        : "max-w-[85%] rounded-2xl bg-white px-3 py-2 text-slate-900 border border-slate-200"
                    }
                  >
                    <p className="text-[14px] leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Mô tả tình huống / thói quen ra quyết định của bạn..."
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
            />
            <Button
              className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
              onClick={send}
              disabled={sending || !draft.trim()}
            >
              {sending ? "Đang phản hồi..." : "Gửi"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

