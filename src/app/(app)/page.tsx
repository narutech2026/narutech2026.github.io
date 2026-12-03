import { AppShell } from "@/components/shell/app-shell";

export default function HomePage() {
  return (
    <AppShell breadcrumb={<span className="text-ink">홈</span>}>
      <article className="mx-auto max-w-[760px] px-6 pt-14 pb-20 md:px-12">
        <h1 className="mb-2 text-title font-semibold">나루스페이스</h1>
        <p className="mb-8 text-ui text-ink-muted">
          나루텍 사내 노트예요. 지금은 준비 단계라서 빈 화면만 보여요.
        </p>

        <section
          aria-labelledby="home-recent"
          className="mb-6 rounded-lg border border-hairline p-6"
        >
          <h2 id="home-recent" className="mb-2 text-[17px] font-semibold">
            최근 본 페이지
          </h2>
          <p className="text-body text-ink-muted">아직 본 페이지가 없어요.</p>
        </section>

        <section
          aria-labelledby="home-todo"
          className="mb-6 rounded-lg border border-hairline p-6"
        >
          <h2 id="home-todo" className="mb-2 text-[17px] font-semibold">
            내게 배정된 할 일
          </h2>
          <p className="text-body text-ink-muted">배정된 할 일이 없어요.</p>
        </section>

        <section
          aria-labelledby="home-inbox"
          className="rounded-lg border border-hairline p-6"
        >
          <h2 id="home-inbox" className="mb-2 text-[17px] font-semibold">
            읽지 않은 알림
          </h2>
          <p className="text-body text-ink-muted">새 알림이 없어요.</p>
        </section>
      </article>
    </AppShell>
  );
}
