"use client";

import * as React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AffiliateLandingPage() {
  const referralCode = "ABC123";
  const [referralLink, setReferralLink] = React.useState("");

  React.useEffect(() => {
    const origin = window.location.origin;
    setReferralLink(`${origin}/?ref=${referralCode}`);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">
        Affiliate Program
      </h1>
      <p className="text-[14px] text-slate-600 leading-relaxed">
        Chương trình hợp tác theo hướng chuyên nghiệp: theo dõi click, signup,
        purchase và quản trị hoa hồng do admin duyệt payout thủ công.
      </p>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Referral link
          </h2>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="refCode">Referral code</Label>
            <Input id="refCode" value={referralCode} readOnly />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="refLink">Link chia sẻ</Label>
            <Input id="refLink" value={referralLink} readOnly />
          </div>
          <Button
            className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            onClick={copyLink}
            disabled={!referralLink}
          >
            Copy link
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Clicks</div>
            <div className="text-[18px] font-semibold text-slate-900">1240</div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Signups</div>
            <div className="text-[18px] font-semibold text-slate-900">96</div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Purchases</div>
            <div className="text-[18px] font-semibold text-slate-900">18</div>
          </CardContent>
        </Card>
        <Card className="shadow-none border-slate-200">
          <CardContent className="p-3">
            <div className="text-[12px] text-slate-500">Conversion</div>
            <div className="text-[18px] font-semibold text-slate-900">1.46%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Commission balance
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Available: 1,240,000 đ
          <br />
          Pending: 310,000 đ
          <br />
          Paid: 2,050,000 đ
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Button
          className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
          onClick={() => {}}
        >
          Referrals
        </Button>
        <Button
          className="h-11 rounded-xl bg-white border border-slate-200 text-slate-900 hover:bg-slate-50"
          onClick={() => {}}
        >
          Payouts
        </Button>
      </div>
    </div>
  );
}

