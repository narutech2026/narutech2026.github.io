/**
 * M0 완료 기준 확인: 회사 도메인에서 보낸 테스트 메일이 도착하는지.
 *
 *   npm run email:test -- 받는주소@회사도메인
 *
 * .env.local 의 RESEND_API_KEY, EMAIL_FROM 을 쓴다. 키와 받는 주소는 출력하지 않는다.
 */
import { Resend } from "resend";
import TestEmail from "../src/emails/test-email";

async function main() {
  const to = process.argv[2];
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!to || !to.includes("@")) {
    console.error("받는 주소를 넣어 주세요. 예: npm run email:test -- hong@example.com");
    process.exit(1);
  }
  if (!apiKey || !from) {
    console.error("RESEND_API_KEY와 EMAIL_FROM을 .env.local에 설정해 주세요.");
    process.exit(1);
  }

  const sentAt = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject: "[나루스페이스] 메일 발송 테스트",
    react: <TestEmail sentAt={sentAt} />,
  });

  if (error) {
    console.error(`발송 실패: ${error.name} - ${error.message}`);
    process.exit(1);
  }
  console.log(`발송 요청 완료 (Resend id: ${data?.id}). 받은편지함을 확인해 주세요.`);
}

main();
