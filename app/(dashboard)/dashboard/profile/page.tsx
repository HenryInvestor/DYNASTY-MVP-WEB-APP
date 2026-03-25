"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatNumber(n: number) {
  return new Intl.NumberFormat("vi-VN").format(n);
}

export default function ProfilePage() {
  const referralCode = "ABC123";
  const [referralLink, setReferralLink] = React.useState("");

  const [myfxbookUser, setMyfxbookUser] = React.useState("");
  const [integrationStatus, setIntegrationStatus] = React.useState<
    "idle" | "validating" | "connected" | "error"
  >("idle");
  const [paymentStatus, setPaymentStatus] = React.useState<
    "idle" | "loading" | "saving" | "saved" | "error"
  >("idle");
  const [commissionRatePercent, setCommissionRatePercent] = React.useState(10);
  const [paymentMethod, setPaymentMethod] = React.useState<
    "bank_transfer" | "paypal" | "wise" | "stripe" | "crypto"
  >("bank_transfer");
  const [country, setCountry] = React.useState("Vietnam");
  const [recipientName, setRecipientName] = React.useState("");
  const [paymentEmail, setPaymentEmail] = React.useState("");
  const [bankName, setBankName] = React.useState("");
  const [bankAccountNumber, setBankAccountNumber] = React.useState("");
  const [bankAccountHolder, setBankAccountHolder] = React.useState("");
  const [swiftCode, setSwiftCode] = React.useState("");
  const [blockchainNetwork, setBlockchainNetwork] = React.useState("");
  const [walletTag, setWalletTag] = React.useState("");
  const [walletAddress, setWalletAddress] = React.useState("");
  const [stripeAccountId, setStripeAccountId] = React.useState("");
  const [paymentNotes, setPaymentNotes] = React.useState("");
  const [paymentError, setPaymentError] = React.useState("");

  React.useEffect(() => {
    // Client-only: tránh dùng `window` trong giai đoạn server render.
    const origin = window.location.origin;
    setReferralLink(`${origin}/?ref=${referralCode}`);
  }, []);

  React.useEffect(() => {
    (async () => {
      setPaymentStatus("loading");
      try {
        const res = await fetch("/api/affiliate/payment-profile");
        const body = await res.json();
        if (body?.ok && body?.data?.profile) {
          const p = body.data.profile;
          setPaymentMethod(
            (p.payout_method as "bank_transfer" | "paypal" | "wise" | "stripe" | "crypto") ??
              "bank_transfer"
          );
          setCountry(String(p.country ?? "Vietnam"));
          setRecipientName(String(p.recipient_name ?? ""));
          setPaymentEmail(String(p.payment_email ?? ""));
          setBankName(String(p.bank_name ?? ""));
          setBankAccountNumber(String(p.bank_account_number ?? ""));
          setBankAccountHolder(String(p.bank_account_holder ?? ""));
          setSwiftCode(String(p.swift_code ?? ""));
          setBlockchainNetwork(String(p.blockchain_network ?? ""));
          setWalletTag(String(p.wallet_tag ?? ""));
          setWalletAddress(String(p.wallet_address ?? ""));
          setStripeAccountId(String(p.stripe_account_id ?? ""));
          setPaymentNotes(String(p.notes ?? ""));
        }
        setCommissionRatePercent(Number(body?.data?.commissionRatePercent ?? 10));
        setPaymentStatus("idle");
      } catch {
        setPaymentStatus("error");
      }
    })();
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
    } catch {
      // MVP: silent fail
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/session/clear", { method: "POST" });
    } catch {
      // ignore
    }
    try {
      localStorage.setItem("traderos_show_relogin_help", "1");
    } catch {
      // ignore
    }
    window.location.href = "/";
  };

  const savePaymentSettings = async () => {
    setPaymentStatus("saving");
    setPaymentError("");
    if (paymentMethod === "crypto") {
      if (!blockchainNetwork.trim() || !walletAddress.trim()) {
        setPaymentStatus("error");
        setPaymentError("Crypto cần Blockchain network và Wallet address.");
        return;
      }
    }
    try {
      const res = await fetch("/api/affiliate/payment-profile", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          payout_method: paymentMethod,
          country,
          recipient_name: recipientName,
          payment_email: paymentEmail,
          bank_name: bankName,
          bank_account_number: bankAccountNumber,
          bank_account_holder: bankAccountHolder,
          swift_code: swiftCode,
          blockchain_network: blockchainNetwork,
          wallet_tag: walletTag,
          wallet_address: walletAddress,
          stripe_account_id: stripeAccountId,
          notes: paymentNotes
        })
      });
      const body = await res.json();
      if (!res.ok || !body?.ok) {
        setPaymentStatus("error");
        setPaymentError("Không thể lưu payment settings. Vui lòng thử lại.");
        return;
      }
      setPaymentStatus("saved");
    } catch {
      setPaymentStatus("error");
      setPaymentError("Không thể lưu payment settings. Vui lòng thử lại.");
    }
  };

  const reportCommission = 840000;
  const monthlyCommission = 400000;
  const totalCommission = reportCommission + monthlyCommission;

  return (
    <div className="flex flex-col gap-4 pb-2">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">Profile</h1>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Account settings
          </h2>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Tên</Label>
            <Input id="name" defaultValue="Trader" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Input id="timezone" defaultValue="Asia/Ho_Chi_Minh" />
          </div>
          <Button
            className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            onClick={() => {}}
          >
            Lưu thay đổi
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Affiliate Program
          </h2>
          <p className="mt-1 text-[13px] text-slate-500 leading-relaxed">
            Chương trình hợp tác chuyên nghiệp. Bạn chia sẻ để người khác khám
            phá Trader DNA; hệ thống ghi nhận tỷ lệ chuyển đổi, và hoa hồng bạn
            nhận được.
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="referralCode">Referral code</Label>
            <Input id="referralCode" value={referralCode} readOnly />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="referralLink">Link chia sẻ</Label>
            <Input id="referralLink" value={referralLink} readOnly />
          </div>
          <Button
            className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            onClick={copyLink}
          >
            Copy link
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Card className="border-slate-200 shadow-none">
              <CardContent className="p-3">
                <div className="text-[12px] text-slate-500">Lượt click</div>
                <div className="text-[18px] font-semibold text-slate-900">
                  {formatNumber(1240)}
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-none">
              <CardContent className="p-3">
                <div className="text-[12px] text-slate-500">Đăng ký</div>
                <div className="text-[18px] font-semibold text-slate-900">
                  {formatNumber(96)}
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-none">
              <CardContent className="p-3">
                <div className="text-[12px] text-slate-500">Mua hàng</div>
                <div className="text-[18px] font-semibold text-slate-900">
                  {formatNumber(18)}
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-none">
              <CardContent className="p-3">
                <div className="text-[12px] text-slate-500">Tỷ lệ chuyển đổi</div>
                <div className="text-[18px] font-semibold text-slate-900">
                  1.46%
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-none">
              <CardContent className="p-3">
                <div className="text-[12px] text-slate-500">Full Report</div>
                <div className="text-[18px] font-semibold text-slate-900">
                  {formatNumber(12)}
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-none">
              <CardContent className="p-3">
                <div className="text-[12px] text-slate-500">Trả phí hàng tháng</div>
                <div className="text-[18px] font-semibold text-slate-900">
                  {formatNumber(6)}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-[13px] font-medium text-slate-900">
              Commission balance
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[13px] text-slate-700">
              <div>
                <div className="text-slate-500">Available</div>
                <div className="font-semibold text-slate-900">1,240,000 đ</div>
              </div>
              <div>
                <div className="text-slate-500">Pending</div>
                <div className="font-semibold text-slate-900">310,000 đ</div>
              </div>
              <div>
                <div className="text-slate-500">Paid</div>
                <div className="font-semibold text-slate-900">2,050,000 đ</div>
              </div>
              <div>
                <div className="text-slate-500">Payout status</div>
                <div className="font-semibold text-slate-900">Manual review</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-[13px] font-medium text-slate-900">Chính sách hoa hồng</div>
            <p className="mt-1 text-[13px] text-slate-500 leading-relaxed">
              Mặc định bạn nhận {commissionRatePercent}% cho mọi loại thanh toán của khách hàng. Hoa hồng
              tiếp tục được ghi nhận cho đến khi khách dừng đóng phí.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 text-[13px] text-slate-700">
              <div className="rounded-lg border border-slate-200 p-2">
                <div className="font-medium text-slate-900">1) Hoa hồng từ Full Report</div>
                <div className="mt-1 text-slate-600">
                  Mức hưởng: {commissionRatePercent}% mỗi giao dịch report.
                </div>
                <div className="mt-1 font-semibold text-slate-900">
                  Tạm tính: {formatNumber(reportCommission)} đ
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-2">
                <div className="font-medium text-slate-900">2) Hoa hồng từ trả phí hàng tháng</div>
                <div className="mt-1 text-slate-600">
                  Mức hưởng: {commissionRatePercent}% mỗi kỳ thanh toán đang hoạt động.
                </div>
                <div className="mt-1 font-semibold text-slate-900">
                  Tạm tính: {formatNumber(monthlyCommission)} đ
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-[13px] font-semibold text-white">
              Tổng kết hoa hồng hiện tại: {formatNumber(totalCommission)} đ
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-[13px] font-medium text-slate-900">
              Payment Settings (MVP)
            </div>
            <p className="mt-1 text-[13px] text-slate-500 leading-relaxed">
              Lưu thông tin thanh toán để nhận hoa hồng của bạn.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="payoutMethod">Payout method</Label>
                <select
                  id="payoutMethod"
                  className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value as "bank_transfer" | "paypal" | "wise" | "stripe" | "crypto"
                    )
                  }
                >
                  <option value="bank_transfer">bank_transfer</option>
                  <option value="paypal">paypal</option>
                  <option value="wise">wise</option>
                  <option value="stripe">stripe</option>
                  <option value="crypto">crypto</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="recipientName">Recipient name</Label>
                <Input
                  id="recipientName"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="paymentEmail">Payment email</Label>
                <Input
                  id="paymentEmail"
                  value={paymentEmail}
                  onChange={(e) => setPaymentEmail(e.target.value)}
                  placeholder="you@gmail.com"
                />
              </div>
              {paymentMethod === "bank_transfer" || paymentMethod === "wise" ? (
                <>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bankName">Bank name</Label>
                    <Input
                      id="bankName"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bankAccountNumber">Bank account number</Label>
                    <Input
                      id="bankAccountNumber"
                      value={bankAccountNumber}
                      onChange={(e) => setBankAccountNumber(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bankAccountHolder">Bank account holder</Label>
                    <Input
                      id="bankAccountHolder"
                      value={bankAccountHolder}
                      onChange={(e) => setBankAccountHolder(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="swiftCode">SWIFT code</Label>
                    <Input
                      id="swiftCode"
                      value={swiftCode}
                      onChange={(e) => setSwiftCode(e.target.value)}
                    />
                  </div>
                </>
              ) : null}
              {paymentMethod === "stripe" ? (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="stripeAccountId">Stripe account ID</Label>
                  <Input
                    id="stripeAccountId"
                    value={stripeAccountId}
                    onChange={(e) => setStripeAccountId(e.target.value)}
                    placeholder="acct_xxx"
                  />
                </div>
              ) : null}
              {paymentMethod === "crypto" ? (
                <>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="blockchainNetwork">Blockchain network</Label>
                    <Input
                      id="blockchainNetwork"
                      value={blockchainNetwork}
                      onChange={(e) => setBlockchainNetwork(e.target.value)}
                      placeholder="Ví dụ: TRON (TRC20), Ethereum (ERC20), BNB Smart Chain (BEP20)"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="walletAddress">Wallet address</Label>
                    <Input
                      id="walletAddress"
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="walletTag">Tag/Memo (nếu có)</Label>
                    <Input
                      id="walletTag"
                      value={walletTag}
                      onChange={(e) => setWalletTag(e.target.value)}
                      placeholder="Ví dụ: XRP tag, MEMO"
                    />
                  </div>
                </>
              ) : null}
              <div className="flex flex-col gap-2">
                <Label htmlFor="paymentNotes">Notes</Label>
                <Input
                  id="paymentNotes"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  placeholder="Thông tin bổ sung cho admin duyệt payout"
                />
              </div>
              <Button
                className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
                onClick={savePaymentSettings}
                disabled={paymentStatus === "saving" || paymentStatus === "loading"}
              >
                {paymentStatus === "saving"
                  ? "Đang lưu..."
                  : paymentStatus === "saved"
                    ? "Đã lưu"
                    : "Save"}
              </Button>
              {paymentError ? (
                <p className="text-[13px] text-red-600">{paymentError}</p>
              ) : null}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Connected Accounts
          </h2>
          <p className="mt-1 text-[13px] text-slate-500 leading-relaxed">
            Kết nối để nhập dữ liệu phân tích hành vi (read-only).
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="text-[13px] font-medium text-slate-900">
              Hướng dẫn kết nối Myfxbook
            </div>
            <ul className="mt-2 list-disc pl-5 text-[13px] leading-relaxed text-slate-600">
              <li>Đăng nhập Myfxbook và kiểm tra account có quyền investor/read-only.</li>
              <li>Chuẩn bị username hoặc portfolio link để nhập vào hệ thống.</li>
              <li>Không dùng mật khẩu giao dịch để đảm bảo an toàn tài khoản.</li>
            </ul>
            <Link href="/help/connect-myfxbook" className="mt-3 inline-block text-[13px] font-medium text-slate-900 underline">
              Xem hướng dẫn chi tiết
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="myfxbook">Myfxbook username / portfolio link</Label>
            <Input
              id="myfxbook"
              value={myfxbookUser}
              onChange={(e) => setMyfxbookUser(e.target.value)}
              placeholder="Ví dụ: your-portfolio"
            />
          </div>
          <Button
            className="h-11 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
            disabled={integrationStatus === "validating" || !myfxbookUser.trim()}
            onClick={async () => {
              setIntegrationStatus("validating");
              await new Promise((r) => setTimeout(r, 600));
              setIntegrationStatus("connected");
            }}
          >
            {integrationStatus === "connected"
              ? "Đã kết nối (MVP)"
              : integrationStatus === "validating"
                ? "Đang kiểm tra..."
                : "Kết nối Myfxbook"}
          </Button>
          <p className="text-[13px] text-slate-500 leading-relaxed">
            Hệ thống chỉ dùng analytics để cập nhật behavior insights và timing
            cycles. Không cần trading permission.
          </p>
        </CardContent>
      </Card>

      <Button
        variant="outline"
        className="h-11 rounded-xl"
        onClick={logout}
      >
        Đăng xuất
      </Button>
      <p className="text-[12px] leading-relaxed text-slate-500">
        Sau khi đăng xuất, bạn sẽ quay về trang Landing. Để vào lại hệ thống,
        hãy ấn nút icon ở góc trên bên phải rồi nhập email của bạn.
      </p>
    </div>
  );
}

