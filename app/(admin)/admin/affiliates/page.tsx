"use client";

import * as React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type AffiliateRow = {
  id: string;
  user_id: string | null;
  referral_code: string | null;
  commission_rate: number | null;
  commission_rate_percent?: number | null;
  status: string | null;
  payment_profile: {
    payout_method?: string | null;
    country?: string | null;
    recipient_name?: string | null;
    payment_email?: string | null;
    bank_name?: string | null;
    bank_account_number?: string | null;
    bank_account_holder?: string | null;
    swift_code?: string | null;
    blockchain_network?: string | null;
    wallet_tag?: string | null;
    wallet_address?: string | null;
    stripe_account_id?: string | null;
    notes?: string | null;
  } | null;
};

export default function AdminAffiliatesPage() {
  const [rows, setRows] = React.useState<AffiliateRow[]>([]);
  const [rateInputs, setRateInputs] = React.useState<Record<string, string>>({});
  const [savingId, setSavingId] = React.useState<string | null>(null);

  const loadRows = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/affiliates");
      const body = await res.json();
      if (body?.ok && Array.isArray(body?.data?.affiliates)) {
        const fetchedRows = body.data.affiliates as AffiliateRow[];
        setRows(fetchedRows);
        setRateInputs((prev) => {
          const next = { ...prev };
          fetchedRows.forEach((row) => {
            if (!next[row.id]) {
              next[row.id] = String(
                row.commission_rate_percent ??
                  (typeof row.commission_rate === "number" ? row.commission_rate * 100 : 10)
              );
            }
          });
          return next;
        });
      }
    } catch {
      // ignore
    }
  }, []);

  React.useEffect(() => {
    void loadRows();
  }, [loadRows]);

  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">Affiliates</h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Affiliate payout information (Full view)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Admin thấy đầy đủ thông tin payout để thanh toán commission chính xác.
        </CardContent>
      </Card>

      <div className="grid gap-3">
        {rows.length === 0 ? (
          <Card>
            <CardContent className="p-4 text-[14px] text-slate-600">
              Chưa có dữ liệu affiliate/payment profile.
            </CardContent>
          </Card>
        ) : (
          rows.map((row) => (
            <Card key={row.id}>
              <CardHeader>
                <h2 className="text-[16px] font-semibold text-slate-900">
                  Referral: {row.referral_code ?? "-"}
                </h2>
              </CardHeader>
              <CardContent className="text-[13px] leading-relaxed text-slate-700">
                Affiliate ID: {row.id}
                <br />
                User ID: {row.user_id ?? "-"}
                <br />
                Commission rate:{" "}
                {row.commission_rate_percent ??
                  (typeof row.commission_rate === "number" ? row.commission_rate * 100 : 0)}
                %
                <br />
                Status: {row.status ?? "-"}
                <br />
                <br />
                <div className="rounded-lg border border-slate-200 p-3">
                  <div className="mb-2 font-semibold text-slate-900">Cập nhật hoa hồng</div>
                  <div className="flex items-center gap-2">
                    <Input
                      value={rateInputs[row.id] ?? ""}
                      onChange={(e) =>
                        setRateInputs((prev) => ({ ...prev, [row.id]: e.target.value }))
                      }
                      placeholder="10"
                    />
                    <Button
                      className="h-10 rounded-lg"
                      disabled={savingId === row.id}
                      onClick={async () => {
                        const ratePercent = Number(rateInputs[row.id] ?? NaN);
                        if (!Number.isFinite(ratePercent) || ratePercent < 0 || ratePercent > 100) {
                          return;
                        }
                        try {
                          setSavingId(row.id);
                          await fetch("/api/admin/affiliates", {
                            method: "PATCH",
                            headers: { "content-type": "application/json" },
                            body: JSON.stringify({
                              affiliate_id: row.id,
                              commission_rate_percent: ratePercent
                            })
                          });
                          await loadRows();
                        } finally {
                          setSavingId(null);
                        }
                      }}
                    >
                      {savingId === row.id ? "Đang lưu..." : "Lưu %"}
                    </Button>
                  </div>
                  <div className="mt-2 text-[12px] text-slate-500">
                    Giá trị từ 0 đến 100 (%). Có thể cập nhật lại bất cứ lúc nào.
                  </div>
                </div>
                <br />
                <span className="font-semibold text-slate-900">Payment profile</span>
                <br />
                Method: {row.payment_profile?.payout_method ?? "-"}
                <br />
                Country: {row.payment_profile?.country ?? "-"}
                <br />
                Recipient: {row.payment_profile?.recipient_name ?? "-"}
                <br />
                Payment email: {row.payment_profile?.payment_email ?? "-"}
                <br />
                Bank name: {row.payment_profile?.bank_name ?? "-"}
                <br />
                Bank account number: {row.payment_profile?.bank_account_number ?? "-"}
                <br />
                Bank account holder: {row.payment_profile?.bank_account_holder ?? "-"}
                <br />
                SWIFT: {row.payment_profile?.swift_code ?? "-"}
                <br />
                Blockchain network: {row.payment_profile?.blockchain_network ?? "-"}
                <br />
                Wallet tag/memo: {row.payment_profile?.wallet_tag ?? "-"}
                <br />
                Wallet: {row.payment_profile?.wallet_address ?? "-"}
                <br />
                Stripe account ID: {row.payment_profile?.stripe_account_id ?? "-"}
                <br />
                Notes: {row.payment_profile?.notes ?? "-"}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

