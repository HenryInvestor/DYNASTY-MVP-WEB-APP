import Link from "next/link";
import { cookies } from "next/headers";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

async function isMyfxbookConnectedBySession() {
  const sessionEmail = cookies().get("traderos_session_email")?.value ?? "";
  if (!sessionEmail) return false;

  const hasSupabaseEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (!hasSupabaseEnv) return false;

  const { supabaseServer } = await import("@/lib/supabase/server");
  const { data: userRow } = await supabaseServer
    .from("users")
    .select("id")
    .eq("email", sessionEmail)
    .maybeSingle();

  const userId = (userRow as { id?: string } | null)?.id ?? null;
  if (!userId) return false;

  const { data: connectedRow } = await supabaseServer
    .from("connected_accounts")
    .select("id,connection_status")
    .eq("user_id", userId)
    .eq("provider", "myfxbook")
    .eq("connection_status", "connected")
    .maybeSingle();

  return Boolean(connectedRow);
}

export default async function DecisionPage() {
  const isMyfxbookConnected = await isMyfxbookConnectedBySession();

  return (
    <div className="flex flex-col gap-4 pb-2">
      <Link href="/dashboard">
        <Button variant="outline" className="h-10 rounded-xl">
          Quay lại Home
        </Button>
      </Link>
      <h1 className="text-[20px] font-semibold text-slate-900">
        Decision Profile
      </h1>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Mô thức ra quyết định (Interpreted)
          </h2>
        </CardHeader>
        <CardContent className="text-[15px] text-slate-700 leading-relaxed">
          Bạn có xu hướng ưu tiên độ rõ ngữ cảnh trước khi kích hoạt hành động.
          Khi điều kiện nhiễu tăng, bạn có thể làm chậm nhịp quyết định hoặc tăng
          số lần kiểm tra.
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-[16px] font-semibold text-slate-900">
            Nhận diện vùng dễ sai
          </h2>
        </CardHeader>
        <CardContent className="text-[15px] text-slate-700 leading-relaxed">
          Dễ giảm hiệu quả nếu bạn liên tục “đợi thêm xác nhận” dù kế hoạch rủi ro
          không thay đổi.
        </CardContent>
      </Card>
      {!isMyfxbookConnected ? (
        <Card className="border-slate-300 bg-slate-50">
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Kết nối Myfxbook để phân tích hành vi thực tế
            </h2>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-[14px] text-slate-700 leading-relaxed">
              Đồng bộ dữ liệu giao dịch read-only để hệ thống phân tích decision
              pattern theo hành vi thật và đề xuất cải thiện kết quả giao dịch.
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/dashboard/profile">
                <Button className="h-11 w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
                  Kết nối Myfxbook ngay
                </Button>
              </Link>
              <Link href="/help/connect-myfxbook">
                <Button variant="outline" className="h-11 w-full rounded-xl">
                  Xem hướng dẫn kết nối
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

