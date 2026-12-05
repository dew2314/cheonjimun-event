import { APP_STORE_URL } from "@/lib/event";

import { BrandIcon } from "./brand-icon";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-brand-50/60 pb-28 lg:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-[16px] font-extrabold text-ink">
            <BrandIcon className="size-7" />
            천지문
          </p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 rounded text-[14px] font-semibold text-brand-600 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
          >
            천지문 앱 바로가기
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
              <path
                d="M5 11 11 5m0 0H6m5 0v5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="sr-only">(새 창에서 열림)</span>
          </a>
        </div>
        <div className="space-y-1 text-[12px] leading-relaxed text-ink-subtle md:text-right">
          <p>
            본 페이지는 채용 과제로 제작한 가상의 이벤트 페이지이며, 실제 천지문 서비스·이벤트와
            무관해요.
          </p>
          <p>입력한 정보는 이벤트 신청 확인에만 사용돼요.</p>
        </div>
      </div>
    </footer>
  );
}
