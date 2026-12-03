import { APP_STORE_URL } from "@/lib/event";

export function SiteHeader() {
  return (
    <header className="relative z-10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 rounded-md text-[17px] font-extrabold tracking-tight text-ink focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
        >
          <span className="flex size-7 items-center justify-center rounded-lg bg-brand-600 text-[13px] text-white">
            천
          </span>
          천지문
        </a>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-3.5 py-2 text-[14px] font-semibold text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
        >
          앱 다운로드
        </a>
      </div>
    </header>
  );
}
