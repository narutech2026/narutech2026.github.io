import "server-only";

/** 서버에서만 쓰는 비밀 값. 클라이언트 번들에 들어가면 빌드가 실패한다. */
function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`환경 변수 ${name}가 설정되지 않았어요. .env.example을 참고해 주세요.`);
  }
  return value;
}

export const serverEnv = {
  get supabaseSecretKey() {
    return required("SUPABASE_SECRET_KEY", process.env.SUPABASE_SECRET_KEY);
  },
  get resendApiKey() {
    return required("RESEND_API_KEY", process.env.RESEND_API_KEY);
  },
  get emailFrom() {
    return required("EMAIL_FROM", process.env.EMAIL_FROM);
  },
};
