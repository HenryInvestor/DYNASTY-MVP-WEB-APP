import Link from "next/link";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ConnectMyfxbookHelpPage() {
  return (
    <div className="min-h-dvh bg-white px-3 pb-16 pt-5 max-w-md mx-auto">
      <header className="mb-4">
        <div className="text-[12px] text-slate-500">Hướng dẫn</div>
        <h1 className="text-[22px] font-semibold text-slate-900">
          Cách kết nối Myfxbook
        </h1>
        <p className="mt-2 text-[14px] text-slate-600 leading-relaxed">
          Hệ thống chỉ dùng dữ liệu analytics ở trạng thái read-only để cập nhật
          behavior insights và timing cycles. Không đặt lệnh, không can thiệp tài khoản.
        </p>
      </header>

      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Các bước
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          <ol className="list-decimal pl-5">
            <li className="mt-2">Đăng nhập Myfxbook.</li>
            <li className="mt-2">
              Chuẩn bị dữ liệu kết nối: username hoặc portfolio link.
            </li>
            <li className="mt-2">
              Kiểm tra account đang ở chế độ investor/read-only (không dùng quyền trade).
            </li>
            <li className="mt-2">
              Vào Trader OS: `Profile` → `Connected Accounts` → nhập thông tin Myfxbook.
            </li>
            <li className="mt-2">Bấm Kết nối Myfxbook để xác nhận và bắt đầu sync dữ liệu.</li>
          </ol>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="text-[13px] font-medium text-slate-900">Thông tin cần chuẩn bị</div>
            <ul className="mt-2 list-disc pl-5 text-[13px] text-slate-600">
              <li>Myfxbook username hoặc portfolio link.</li>
              <li>Investor/read-only access (nếu broker yêu cầu).</li>
              <li>Không nhập master password hoặc API có quyền đặt lệnh.</li>
            </ul>
          </div>

          <div className="mt-4 text-[13px] text-slate-500">
            Nếu gặp lỗi, hãy kiểm tra lại quyền truy cập read-only, trạng thái account trên Myfxbook và thử kết nối lại.
          </div>
        </CardContent>
      </Card>

      <div className="mt-5">
        <Link href="/dashboard/profile">
          <Button className="h-12 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
            Quay lại Profile
          </Button>
        </Link>
      </div>
    </div>
  );
}

