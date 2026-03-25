import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminPaymentsPage() {
  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">Payments</h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Payment records (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Nguồn: `/api/admin/payments`. Hiển thị provider, amount, status,
          affiliate_id và referral_code.
        </CardContent>
      </Card>
    </div>
  );
}

