import { APP_STORE_URL } from "@/lib/event";

import { BrandIcon } from "./brand-icon";

const NAV_ITEMS = [
  { href: "#event-info", label: "이벤트 안내" },
  { href: "#features", label: "서비스 소개" },
  { href: "#faq", label: "FAQ" },
];

const navLink =
  "rounded-full px-3.5 py-2 text-[14px] font-semibold text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 rounded-md text-[17px] font-extrabold tracking-tight text-ink focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
        >
          <BrandIcon className="size-8" />
          천지문
        </a>
        <nav aria-label="주요 메뉴" className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={`hidden sm:inline-flex ${navLink}`}>
              {item.label}
            </a>
          ))}
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={navLink}>
            앱 다운로드
            <span className="sr-only">(새 창에서 열림)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
