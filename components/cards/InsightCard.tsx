import * as React from "react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function InsightCard({
  title,
  children,
  className
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn(className)}>
      <CardHeader className="p-4">
        <h2 className="text-[16px] font-semibold text-slate-900">{title}</h2>
      </CardHeader>
      <CardContent className="p-4">
        <div className="text-[16px] leading-relaxed text-slate-700">{children}</div>
      </CardContent>
    </Card>
  );
}

