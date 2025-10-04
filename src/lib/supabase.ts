import { Database } from "@/types/db";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseKey) {
  // 빌드 타임 프리렌더링 같은 경우에 null 일 수 있음
  console.warn("⚠️ Missing Supabase environment variables.");
}

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);
