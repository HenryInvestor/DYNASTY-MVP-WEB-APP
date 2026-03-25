import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@/lib/types/supabase";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Browser client: dùng cho client components.
// Lưu ý: Next sẽ thay thế env vars ở build time.
export const supabaseBrowser = createBrowserClient<Database>(
  supabaseUrl as string,
  supabaseAnonKey as string
);

