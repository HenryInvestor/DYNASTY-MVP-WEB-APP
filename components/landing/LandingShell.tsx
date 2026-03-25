"use client";

import * as React from "react";

import { LoginIcon } from "@/components/navigation/LoginIcon";
import { Button } from "@/components/ui/button";

export function LandingShell({ children }: { children: React.ReactNode }) {
  const [showReloginPopup, setShowReloginPopup] = React.useState(false);

  React.useEffect(() => {
    try {
      const forceShow = localStorage.getItem("traderos_show_relogin_help") === "1";
      const hasVisitedApp = localStorage.getItem("traderos_has_visited_app") === "1";
      const alreadyShownInThisSession =
        sessionStorage.getItem("traderos_relogin_help_shown") === "1";
      const shouldShow = forceShow || (hasVisitedApp && !alreadyShownInThisSession);
      if (shouldShow) {
        setShowReloginPopup(true);
        sessionStorage.setItem("traderos_relogin_help_shown", "1");
      }
    } catch {
      // ignore
    }
  }, []);

  const dismissPopup = () => {
    setShowReloginPopup(false);
    try {
      localStorage.removeItem("traderos_show_relogin_help");
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-dvh bg-white">
      <header className="sticky top-0 z-10 flex items-center justify-end border-b border-slate-200 bg-white/90 px-3 py-2 backdrop-blur">
        <div className="flex items-center justify-end w-full max-w-md">
          <LoginIcon />
        </div>
      </header>
      {showReloginPopup ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-3 sm:items-center">
          <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl">
            <h2 className="text-[16px] font-semibold text-slate-900">
              Hướng dẫn đăng nhập lại
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
              Để vào lại hệ thống, hãy ấn nút icon ở góc trên bên phải, sau đó nhập email của bạn.
            </p>
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                className="h-10 flex-1 rounded-xl"
                onClick={dismissPopup}
              >
                Đóng
              </Button>
              <Button
                className="h-10 flex-1 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                onClick={dismissPopup}
              >
                Đã hiểu
              </Button>
            </div>
          </div>
        </div>
      ) : null}
      <main className="mx-auto w-full max-w-md px-3 pb-24 pt-6">
        {children}
      </main>
    </div>
  );
}

