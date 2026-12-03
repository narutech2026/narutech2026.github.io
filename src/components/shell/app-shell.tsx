"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./sidebar";
import { BellIcon, CloseIcon, MenuIcon, SearchIcon } from "./icons";

/**
 * 앱 셸: 데스크톱은 고정 사이드바(260px) + 본문,
 * 모바일(768px 미만)은 상단 바 + 왼쪽 서랍.
 */
export function AppShell({
  breadcrumb,
  children,
}: {
  breadcrumb: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  // 서랍을 연 경로를 기억해, 다른 페이지로 옮기면 자동으로 닫힌 상태가 된다.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const drawerOpen = openedAt === pathname;
  const setDrawerOpen = (open: boolean) => setOpenedAt(open ? pathname : null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedAt(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <div className="flex min-h-dvh">
      {/* 데스크톱 사이드바 */}
      <div className="sticky top-0 hidden h-dvh shrink-0 md:block">
        <Sidebar />
      </div>

      {/* 모바일 서랍 */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="메뉴 닫기"
            className="absolute inset-0 bg-black/30"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="메뉴"
            className="absolute inset-y-0 left-0 shadow-float"
          >
            <Sidebar />
            <button
              type="button"
              aria-label="메뉴 닫기"
              className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-sm text-ink-muted"
              onClick={() => setDrawerOpen(false)}
            >
              <CloseIcon width={18} height={18} />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-12 items-center gap-2 border-b border-hairline bg-parchment/80 px-2 backdrop-blur-xl md:px-6">
          <button
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={drawerOpen}
            className="flex size-11 items-center justify-center rounded-sm text-ink md:hidden"
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon width={20} height={20} />
          </button>
          <div className="min-w-0 flex-1 truncate text-[13px] text-ink-muted">
            {breadcrumb}
          </div>
          <div className="flex md:hidden">
            <button
              type="button"
              disabled
              aria-label="검색"
              className="flex size-11 items-center justify-center rounded-sm text-ink disabled:opacity-50"
            >
              <SearchIcon width={20} height={20} />
            </button>
            <button
              type="button"
              disabled
              aria-label="알림함"
              className="flex size-11 items-center justify-center rounded-sm text-ink disabled:opacity-50"
            >
              <BellIcon width={20} height={20} />
            </button>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
