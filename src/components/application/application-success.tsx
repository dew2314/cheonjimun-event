import { useEffect, useRef } from "react";

import type { ApplicationSuccessResponse } from "@/lib/event-application/api-types";
import { APP_STORE_URL } from "@/lib/event";

import { ArrowIcon } from "../ui/icons";
import { WeaknessCardView } from "./weakness-card-view";

export function ApplicationSuccess({ data }: { data: ApplicationSuccessResponse["data"] }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // 폼이 사라지고 결과로 바뀌었음을 스크린리더 사용자에게도 알리기 위해 제목으로 포커스를 옮긴다.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-brand-600">신청 완료</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 text-[22px] leading-snug font-bold text-ink outline-none"
        >
          {data.nickname}님의 약점 카드가 도착했어요
        </h2>
      </div>

      <WeaknessCardView card={data.card} />

      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink/90 focus-visible:ring-4 focus-visible:ring-brand-300 focus-visible:outline-none"
      >
        천지문 앱에서 시선 리포트 받기
        <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
      </a>
      <p className="text-center text-[13px] text-ink-subtle">
        앱에서 지문을 읽으면 내 시선이 어디서 머물렀는지 확인할 수 있어요.
      </p>
    </div>
  );
}
