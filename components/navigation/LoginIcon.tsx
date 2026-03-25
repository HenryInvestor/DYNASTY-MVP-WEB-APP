import Link from "next/link";
import { LogIn } from "lucide-react";

export function LoginIcon() {
  return (
    <Link
      href="/login"
      aria-label="Đăng nhập"
      className="inline-flex items-center justify-center rounded-full p-2 text-slate-700 hover:bg-slate-100"
    >
      <LogIn className="h-5 w-5" />
    </Link>
  );
}

