/**
 * 환경 변수 접근은 여기로 모은다. 값이 없으면 어떤 키가 빠졌는지만 알려 주고,
 * 값 자체는 절대 로그에 남기지 않는다.
 */
function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`환경 변수 ${name}가 설정되지 않았어요. .env.example을 참고해 주세요.`);
  }
  return value;
}

/** 브라우저에서도 쓰는 공개 값 (NEXT_PUBLIC_*) */
export const publicEnv = {
  get supabaseUrl() {
    return required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL);
  },
  get supabasePublishableKey() {
    return required(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    );
  },
};
