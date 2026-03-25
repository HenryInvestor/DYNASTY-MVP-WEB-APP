import Link from "next/link";
import { strategyLibrary } from "@/lib/strategy";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StrategyPage() {
  const strategy = strategyLibrary[0];

  return (
    <div className="flex flex-col gap-4 pb-2">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">
        Strategy Intelligence
      </h1>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            {strategy.name}
          </h2>
        </CardHeader>
        <CardContent className="text-[15px] text-slate-700 leading-relaxed">
          {strategy.description}
        </CardContent>
      </Card>

      <div className="grid gap-3">
        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Strategy Principles
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            <ul className="list-disc pl-5">
              {strategy.marketPhilosophy.map((p) => (
                <li key={p} className="mt-1">
                  {p}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Execution Logic Patterns
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            <div className="mb-3">
              <div className="font-medium text-slate-900">Entry Logic</div>
              <ul className="list-disc pl-5">
                {strategy.entryLogic.rules.map((r) => (
                  <li key={r} className="mt-1">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-medium text-slate-900">Exit Logic</div>
              <ul className="list-disc pl-5">
                {strategy.exitLogic.rules.map((r) => (
                  <li key={r} className="mt-1">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Risk Logic Reference
            </h2>
          </CardHeader>
          <CardContent className="text-[15px] text-slate-700 leading-relaxed">
            <ul className="list-disc pl-5">
              {strategy.riskLogic.risk_controls.map((r) => (
                <li key={r} className="mt-1">
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-3 text-[13px] text-slate-500">
              Đây là tài liệu khung tham chiếu. Trader OS dùng để tổ chức tư duy
              theo cấu trúc, không phải tín hiệu giao dịch.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

