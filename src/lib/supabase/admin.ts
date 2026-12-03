import "server-only";
import { createClient } from "@supabase/supabase-js";
import { publicEnv } from "@/lib/env";
import { serverEnv } from "@/lib/server-env";

/**
 * 시크릿 키(구 service_role)로 RLS를 우회하는 관리자 클라이언트.
 * 서버 코드에서만, 꼭 필요한 곳(계정 생성, 로그인 2단계 등)에서만 쓴다.
 */
export function createAdminClient() {
  return createClient(publicEnv.supabaseUrl, serverEnv.supabaseSecretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
