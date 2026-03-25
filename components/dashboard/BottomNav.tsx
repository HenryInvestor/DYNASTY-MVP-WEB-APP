"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import {
  Home,
  Target,
  Clock3,
  Sparkles,
  UserCircle2,
  MessageSquareText
} from "lucide-react";

import { cn } from "@/lib/utils";

type TabKey =
  | "home"
  | "decision"
  | "timing"
  | "strategy"
  | "coach"
  | "profile";

const tabs: Array<{
  key: TabKey;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: "home", label: "Home", href: "/dashboard", icon: Home },
  {
    key: "decision",
    label: "Decision",
    href: "/dashboard/decision",
    icon: Target
  },
  {
    key: "timing",
    label: "Timing",
    href: "/dashboard/time",
    icon: Clock3
  },
  {
    key: "strategy",
    label: "Strategy",
    href: "/dashboard/strategy",
    icon: Sparkles
  },
  {
    key: "coach",
    label: "Coach",
    href: "/dashboard/coach",
    icon: MessageSquareText
  },
  { key: "profile", label: "Profile", href: "/dashboard/profile", icon: UserCircle2 }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Trader OS"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-md items-stretch justify-between px-2 py-2">
        {tabs.map((tab) => {
          const isActive =
            tab.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname?.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.key}
              href={tab.href}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-1 rounded-lg py-2 text-[11px] text-slate-600",
                isActive && "text-slate-900"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-slate-900" : "text-slate-500")} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

