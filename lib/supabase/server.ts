import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import type { Database } from "@/lib/types/supabase";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Server client: dùng trong route handler / server components.
export const supabaseServer = createServerClient<Database>(
  supabaseUrl as string,
  supabaseAnonKey as string,
  {
    cookies: {
      getAll() {
        return cookies().getAll();
      },
      setAll(cookiesToSet) {
        // Supabase SSR cần set cookie để duy trì session.
        cookiesToSet.forEach(({ name, value, options }) => {
          cookies().set(name, value, options);
        });
      }
    }
  }
);

