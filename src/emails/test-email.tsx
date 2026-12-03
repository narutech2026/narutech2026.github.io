import {
  Body,
  Container,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from "@react-email/components";

/**
 * M0 발송 확인용 메일. 디자인 토큰(흰 배경, 파란 강조 하나)을 따른다.
 * 인증번호·초대·재설정 템플릿은 M1에서 같은 틀로 만든다.
 */
export default function TestEmail({ sentAt = "2026-12-03 09:00" }: { sentAt?: string }) {
  return (
    <Html lang="ko">
      <Preview>나루스페이스 메일 발송 테스트예요</Preview>
      <Body style={body}>
        <Container style={container}>
          <Text style={brand}>나루스페이스</Text>
          <Heading as="h1" style={h1}>
            메일 발송 테스트
          </Heading>
          <Text style={text}>
            이 메일이 보였다면 회사 도메인에서 Resend로 보내는 설정이 잘 됐어요.
          </Text>
          <Hr style={hr} />
          <Text style={muted}>보낸 시각: {sentAt}</Text>
        </Container>
      </Body>
    </Html>
  );
}

const font =
  "Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', system-ui, sans-serif";
const body = { backgroundColor: "#ffffff", fontFamily: font, margin: 0 };
const container = { maxWidth: "480px", margin: "0 auto", padding: "40px 24px" };
const brand = { fontSize: "14px", fontWeight: 600, color: "#0066cc", margin: "0 0 24px" };
const h1 = { fontSize: "24px", fontWeight: 600, color: "#1d1d1f", margin: "0 0 12px" };
const text = { fontSize: "16px", lineHeight: "1.5", color: "#1d1d1f", margin: 0 };
const hr = { borderColor: "#e0e0e0", margin: "24px 0" };
const muted = { fontSize: "12px", color: "#6e6e73", margin: 0 };
