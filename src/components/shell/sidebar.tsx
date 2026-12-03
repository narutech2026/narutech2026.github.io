import Link from "next/link";
import type { ReactNode } from "react";
import {
  BellIcon,
  GearIcon,
  HomeIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "./icons";

function NavItem({
  href,
  icon,
  children,
  current,
  muted,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
  current?: boolean;
  muted?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={[
        "flex min-h-9 items-center gap-2 rounded-sm px-2.5 text-ui max-md:min-h-11",
        current
          ? "bg-primary-subtle font-semibold text-primary"
          : muted
            ? "text-ink-muted hover:bg-parchment-hover"
            : "text-ink hover:bg-parchment-hover",
      ].join(" ")}
    >
      <span className="text-ink-muted">{icon}</span>
      {children}
    </Link>
  );
}

function SectionHeader({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-2.5 pt-4 pb-1">
      <span className="text-caption font-semibold text-ink-muted">
        {children}
      </span>
      <button
        type="button"
        disabled
        aria-label="페이지 추가 (준비 중)"
        className="flex size-6 items-center justify-center rounded-sm text-ink-muted disabled:opacity-50"
      >
        <PlusIcon width={14} height={14} />
      </button>
    </div>
  );
}

export function Sidebar() {
  return (
    <nav
      aria-label="사이드바"
      className="flex h-full w-[260px] flex-col gap-1 border-r border-hairline bg-parchment px-3 py-4"
    >
      <div className="flex items-center gap-2.5 px-2.5 pt-1.5 pb-3">
        <div className="flex size-7 items-center justify-center rounded-sm bg-ink text-[13px] font-semibold text-white">
          N
        </div>
        <div className="text-ui font-semibold">나루스페이스</div>
      </div>

      <button
        type="button"
        disabled
        className="mb-1 flex h-9 items-center gap-2 rounded-pill border border-hairline bg-canvas px-3 text-[13px] text-ink-muted"
        title="검색은 M2에서 열려요"
      >
        <SearchIcon width={14} height={14} />
        <span className="flex-1 text-left">검색</span>
        <span className="text-caption">⌘K</span>
      </button>

      <NavItem href="/" icon={<HomeIcon />} current>
        홈
      </NavItem>
      <NavItem href="/" icon={<BellIcon />}>
        알림함
      </NavItem>

      <SectionHeader>공용</SectionHeader>
      <p className="px-2.5 py-1 text-caption text-ink-muted">
        아직 페이지가 없어요
      </p>

      <div className="flex-1" />

      <NavItem href="/" icon={<TrashIcon />} muted>
        휴지통
      </NavItem>
      <NavItem href="/" icon={<GearIcon />} muted>
        설정
      </NavItem>
    </nav>
  );
}
