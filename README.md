# 나루스페이스 인계 패키지

Claude Code로 구현을 시작할 때 이 폴더를 새 레포지토리 루트에 그대로 복사하세요.

## 들어 있는 것

| 파일 | 내용 |
| --- | --- |
| `CLAUDE.md` | Claude Code가 매번 읽는 작업 규칙 (기준 문서, 스택, 마일스톤 방식) |
| `docs/plan.md` | 최종 기획서 (2026-12-03 확정본, 원본은 Claude Doc) |
| `docs/DESIGN-apple.md` | 디자인 시스템 원문 |
| `docs/design/*.html` | 화면 시안 8장, 브라우저로 바로 열림 |

화면 시안 8장: Main(페이지 편집), Table(DB 표), Board(DB 칸반), Dashboard(대시보드), Login(로그인·인증번호), Mobile(모바일 읽기 모드), ViewBuilder(뷰 생성 설정), ViewResult(뷰 생성 결과와 권한).

원본 링크
- 기획서(Claude Doc): https://claude.ai/artifact/6QfziG9rWPJ9hEbvvgbNci
- 화면 디자인 캔버스: https://claude.ai/artifact/XncJBrts26pu8EYdaREiZP

## 시작 전에 준비할 것

- GitHub 레포지토리 (예: `naruspace`)
- Supabase 프로젝트, Vercel 프로젝트, Resend 계정
- Resend에 인증할 회사 도메인의 DNS 수정 권한
- 최초 관리자 1명의 아이디·이메일

## Claude Code 스킬·플러그인 설치 (M0에서 한 번)

레포 루트에서 실행하세요. 플러그인 이름은 설치 전에 Claude Code에서 `/plugin`으로 확인하세요.

**필수**

```bash
# Supabase: RLS, 마이그레이션, Next.js 인증 가이드 (supabase, supabase-postgres-best-practices)
npx skills add supabase/agent-skills

# Next.js / React
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices
npx skills add vercel/next.js --skill next-dev-loop
```

Claude Code 안에서:

```
/plugin install supabase@claude-plugins-official   # Supabase MCP: 개발용 프로젝트에만 연결 (운영 DB 연결 금지)
/plugin install resend@claude-plugins-official     # Resend MCP + react-email, email-best-practices 스킬. 설치 후 /mcp에서 로그인
/plugin install vercel@claude-plugins-official     # 배포·로그 확인
/plugin install playwright@claude-plugins-official # 브라우저로 화면 확인, E2E 테스트
/plugin install security-guidance@claude-plugins-official # 코드 편집 중 보안 위험 패턴 경고
```

**권장**

```
/plugin install frontend-design@claude-plugins-official # 시안 → 화면 구현 (토큰은 plan.md 9장 우선)
/plugin install typescript-lsp@claude-plugins-official  # typescript-language-server 설치 필요
```

`/code-review`, `/security-review`는 기본 내장이에요. M1(로그인) 뒤에는 꼭 한 번 돌리세요.

`npx skills add`는 레포 안에 스킬 파일을 만들어요. 커밋해서 팀과 같이 쓰고, 비공식 모음 사이트의 스킬은 쓰지 마세요.

## Claude Code에 처음 보낼 말 (예시)

```
docs/plan.md와 CLAUDE.md를 읽고 M0(준비)를 구현해줘.
완료 기준을 통과하면 PR을 열고, 내가 해야 할 설정(Supabase·Vercel·Resend 키, DNS)은 목록으로 알려줘.
```

M0 PR을 확인한 뒤 "M1을 구현해줘"처럼 마일스톤을 하나씩 이어서 맡기세요.
