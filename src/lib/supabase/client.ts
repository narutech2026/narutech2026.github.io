import { createBrowserClient } from "@supabase/ssr";
import { publicEnv } from "@/lib/env";

/** 클라이언트 컴포넌트용 Supabase 클라이언트 (RLS 적용, 공개 키만 사용) */
export function createClient() {
  return createBrowserClient(publicEnv.supabaseUrl, publicEnv.supabasePublishableKey);
}
