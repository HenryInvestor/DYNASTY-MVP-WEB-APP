import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminUsersPage() {
  return (
    <div className="mx-auto w-full max-w-md px-3 pb-16 pt-4 flex flex-col gap-4">
      <h1 className="text-[22px] font-semibold text-slate-900">Users</h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Danh sách users (MVP)
          </h2>
        </CardHeader>
        <CardContent className="text-[14px] text-slate-700 leading-relaxed">
          Nối dữ liệu từ `/api/admin/users`. Trên mobile, hiển thị dưới dạng
          card để tránh table nặng.
        </CardContent>
      </Card>
    </div>
  );
}

