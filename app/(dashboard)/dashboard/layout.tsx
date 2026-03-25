import type { Metadata } from "next";

import { BottomNav } from "@/components/dashboard/BottomNav";
import { ReloginHintTracker } from "@/components/dashboard/ReloginHintTracker";

export const metadata: Metadata = {
  title: "Trader OS",
  description: "Human Intelligence Operating System for Traders"
};

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-slate-50">
      <ReloginHintTracker />
      <div className="mx-auto max-w-md px-3 pb-24 pt-4">{children}</div>
      <BottomNav />
    </div>
  );
}

