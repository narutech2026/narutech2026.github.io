# 나루스페이스 설정 안내 (M0)

코드로 할 수 없는 계정·키·DNS 설정을 모았어요. 위에서부터 차례로 하면 돼요.

## 1. Supabase

1. supabase.com에서 프로젝트 2개를 만들어요: `naruspace-dev`(개발·프리뷰), `naruspace`(운영). 지역은 Northeast Asia (Seoul).
2. 각 프로젝트의 **Project Settings > API Keys**에서 값을 확인해요.
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Publishable key(`sb_publishable_...`) → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - Secret key(`sb_secret_...`) → `SUPABASE_SECRET_KEY` (서버 전용, 절대 공유 금지)
3. **Authentication > Sign In / Providers**에서 "Allow new users to sign up"을 꺼요(계정은 관리자만 만들어요).
4. **Authentication > URL Configuration**의 Site URL을 운영 주소로, Redirect URLs에 `http://localhost:3000/**`와 Vercel 프리뷰 주소(`https://*-<vercel팀>.vercel.app/**`)를 넣어요.
5. 마이그레이션 적용: `npx supabase login` → `npx supabase link --project-ref <ref>` → `npx supabase db push`.

로컬 개발은 Docker Desktop을 켠 뒤 `npm run db:start`로 로컬 Supabase를 띄우고, 출력된 URL·키를 `.env.local`에 넣어요.

## 2. Resend (메일)

1. resend.com에서 **Domains > Add Domain**으로 `mail.<회사도메인>`(예: `mail.narutech.co.kr`)을 추가해요. 홈페이지가 쓰는 루트 도메인 대신 서브도메인을 써요.
2. 안내되는 DNS 레코드(SPF용 MX·TXT, DKIM TXT)를 도메인 DNS에 추가하고 Verify를 눌러요. DMARC TXT(`_dmarc`)도 `v=DMARC1; p=none;`으로 하나 추가하길 권해요.
3. **API Keys**에서 "Sending access" 키를 만들어 `RESEND_API_KEY`에 넣어요.
4. `EMAIL_FROM`은 `나루스페이스 <no-reply@mail.<회사도메인>>` 형식이에요.
5. 확인: `.env.local`에 위 두 값을 넣고 `npm run email:test -- 내주소@회사도메인`. 메일이 오면 M0 완료 기준의 메일 항목이 통과예요.
6. (M1 전에) Supabase **Authentication > Emails > SMTP Settings**에 Resend SMTP(`smtp.resend.com`, 465, 사용자 `resend`, 비밀번호 = API 키)를 넣어요.

## 3. Vercel

1. vercel.com에서 **Add New > Project**로 GitHub 저장소 `narutech2026/narutech2026.github.io`를 가져와요. Framework는 Next.js로 자동 인식되고, Root Directory는 그대로(저장소 루트) 둬요.
2. **Settings > Environment Variables**에 `.env.example`의 키를 넣어요.
   - Production: 운영 Supabase 값
   - Preview·Development: 개발 Supabase 값
   - `NEXT_PUBLIC_SITE_URL`: Production은 운영 주소, Preview는 비워 두면 돼요(M1에서 Vercel 주소로 대체).
3. 이후 main에 머지하면 운영 배포, PR마다 프리뷰 배포가 자동으로 생겨요.
4. 앱 주소는 홈페이지와 겹치지 않게 서브도메인(예: `space.narutech.co.kr`)을 **Settings > Domains**에 추가하고, 안내되는 CNAME을 DNS에 넣어요.

## 4. GitHub Pages(회사 홈페이지)와의 관계

이 저장소 main은 `narutech.co.kr` 홈페이지(`index.html`, `CNAME`, `logo-square.jpg`)를 GitHub Pages로 배포하고 있어요. 루트의 `_config.yml`이 앱 코드와 문서를 홈페이지 빌드에서 제외해요. 홈페이지 파일은 건드리지 않았어요.

단, 이 저장소는 **공개(public)** 라서 기획서와 앱 코드가 GitHub에서 누구나 볼 수 있어요. 비밀값은 커밋하지 않으니 보안 사고는 아니지만, 사내 기획이 공개되는 게 싫다면 앱을 별도 비공개 저장소(예: `naruspace`)로 옮기는 걸 권해요.

## 5. Claude Code 플러그인

`.claude/settings.json`에 README의 플러그인(supabase, resend, vercel, playwright, security-guidance, frontend-design, typescript-lsp)을 켜 두었어요. 저장소를 처음 열면 Claude Code가 설치를 물어보니 승인하면 돼요. 설치 뒤 `/mcp`에서 Supabase(개발 프로젝트만), Resend, Vercel에 로그인해요. typescript-lsp는 `npm i -g typescript-language-server typescript`가 필요해요.

스킬(supabase, supabase-postgres-best-practices, vercel-react-best-practices, next-dev-loop)은 `.claude/skills/`에 커밋돼 있어요. 버전은 `skills-lock.json`에 있고, `npx skills update`로 갱신해요.
