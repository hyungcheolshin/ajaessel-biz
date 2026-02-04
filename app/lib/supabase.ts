import { createClient, SupabaseClient } from "@supabase/supabase-js";

// 클라이언트 인스턴스 캐싱 (클라이언트 사이드에서만 사용)
let supabaseClient: SupabaseClient | null = null;

// 함수로 export하여 필요할 때만 초기화 (로컬과 Vercel 모두에서 작동)
export function getSupabaseClient(): SupabaseClient {
  // 빌드 시점/서버 사이드에서는 절대 초기화하지 않음
  if (typeof window === "undefined") {
    // 빌드 시점에는 더미 객체 반환 (실제로는 사용되지 않음)
    // "use client" 컴포넌트에서만 호출되므로 여기 도달하지 않음
    return {} as SupabaseClient;
  }

  // 클라이언트 사이드에서만 실제 클라이언트 생성
  if (!supabaseClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!url || !key) {
      throw new Error(
        "Supabase environment variables are not set. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment variables."
      );
    }
    
    supabaseClient = createClient(url, key);
  }

  return supabaseClient;
}
