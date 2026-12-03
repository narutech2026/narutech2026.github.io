-- M0: 기본 확장만 켠다. 테이블은 M1부터 마일스톤별 마이그레이션으로 추가한다.
-- 검색(plan.md 1장): 제목·본문 한글 부분일치를 위한 trigram 인덱스용.
create extension if not exists pg_trgm with schema extensions;
