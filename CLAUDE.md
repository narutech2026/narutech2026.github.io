# 나루스페이스 (Naruspace)

직원 20명이 함께 쓰는 사내 노트 웹앱. 페이지 + Notion식 데이터베이스(표·칸반), 관계형·롤업, 대시보드, 뷰 생성(DB 조인 보기).

## 기준 문서

- 기획서: `docs/plan.md` — 범위, 데이터 모델, 권한, 화면, 로드맵, 완료 기준이 모두 여기 있다. 기획서와 다르게 구현해야 하면 PR 설명에 이유를 적는다.
- 디자인 토큰: `docs/DESIGN-apple.md` + `docs/plan.md` 9장(앱용 조정). 9장이 우선한다.
- 화면 시안: `docs/design/*.html` (브라우저로 바로 열림). 시안의 숫자·이름은 예시 데이터. 시안과 기획서가 다르면 기획서를 따른다.
- `[기본값]` 표시: 사용자가 따로 정하지 않아 기획 단계에서 정한 값. 더 나은 방법이 있으면 바꿔도 되지만 PR 설명에 적는다. 표시가 없는 항목은 사용자가 확정한 것이므로 바꾸지 않는다.

## 스택

Next.js(App Router, TypeScript) on Vercel · Supabase(Postgres, Auth, Realtime, RLS) · Resend + React Email · Tailwind.
세부 라이브러리는 `docs/plan.md` 1장 표를 따른다.
Next.js 16(Cache Components 켜짐)은 학습 데이터와 API가 다를 수 있으니 `AGENTS.md` 안내대로 `node_modules/next/dist/docs/`를 먼저 확인한다.
계정·키·DNS 설정 절차는 `docs/setup.md`.

## 스킬·도구 사용 (설치 방법은 README.md)

- 스키마, 마이그레이션, RLS, 인덱스, 쿼리 작업 전: `supabase-postgres-best-practices` 스킬을 읽는다. 그 밖의 Supabase 작업(인증, SSR 클라이언트, CLI)은 `supabase` 스킬.
- Supabase MCP는 개발용 프로젝트에서만 쓴다. 운영 DB에는 MCP로 쓰기 작업을 하지 않고, 변경은 마이그레이션 파일과 PR로만 한다.
- 메일 템플릿(인증번호, 초대, 비밀번호 재설정)은 `react-email` 스킬, 발신 도메인 설정은 `email-best-practices` 스킬을 따른다.
- React·Next.js 코드는 `vercel-react-best-practices`, 개발 서버 확인은 `next-dev-loop`.
- 화면 구현은 `docs/design/` 시안과 `docs/plan.md` 9장 토큰이 기준이다. `frontend-design` 스킬을 쓰더라도 색·글꼴·모서리·그림자 규칙은 바꾸지 않는다.
- 각 마일스톤 PR 전에 `/code-review`를 돌리고, M1(인증)·M3(잠금)·M5(뷰 생성 권한) PR 전에는 `/security-review`도 돌린다.
- Playwright: 화면을 만들거나 고치면 Playwright로 실제 브라우저에서 열어 동작을 확인한다. 데스크톱(1440px)·모바일(390px) 폭 스크린샷을 `docs/design/` 시안과 비교하고 PR에 붙인다. 각 마일스톤의 완료 기준은 가능한 한 Playwright 테스트(`e2e/`)로 남겨, 다음 마일스톤에서도 다시 돌린다. 편집 잠금처럼 두 사람이 필요한 시나리오는 브라우저 컨텍스트 두 개로 테스트한다.
- Security Guidance: 플러그인이 보안 경고를 띄우면 무시하지 말고 고치거나, 안전한 이유를 PR 설명에 적는다. 이 앱에서 특히 지킬 것: 모든 테이블 RLS, 서비스 롤 키는 서버 코드에서만, 인증번호·비밀번호는 해시로만 저장, 사용자 입력을 SQL 문자열에 이어 붙이지 않기(뷰 생성 RPC 포함), 편집기 HTML 출력 시 XSS 방지, 로그에 개인정보·인증번호 남기지 않기.

## 작업 방식

- 로드맵(`docs/plan.md` 10장)의 마일스톤 M0~M7 순서로, 마일스톤 하나당 브랜치 하나와 PR 하나.
- 각 마일스톤의 "완료 기준"을 테스트나 직접 확인으로 통과시킨 뒤 PR을 연다.
- DB 변경은 Supabase CLI 마이그레이션 파일로만 한다. 모든 테이블에 RLS를 켜고 권한 테스트를 함께 쓴다.
- 비밀값(API 키, 서비스 롤 키)은 커밋하지 않는다. `.env.example`에 키 이름만 둔다.
- 사용자에게 보이는 글은 모두 한국어, 해요체. 서비스명은 화면에 "나루스페이스", 코드·도메인에는 "naruspace".
- Supabase·Next.js API는 구현 전에 최신 공식 문서로 확인한다(특히 3장 인증 흐름).
