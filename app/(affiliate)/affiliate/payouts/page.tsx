import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AffiliatePayoutsPage() {
  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">
        Payout history
      </h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Payout records (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Hiển thị payout_amount, payout_method, status, processed_at và ghi
          chú. Admin sẽ che thông tin nhạy cảm trên UI admin.
        </CardContent>
      </Card>
    </div>
  );
}

