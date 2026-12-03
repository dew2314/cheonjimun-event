"use client";

import { useEffect, useState } from "react";

/**
 * 모바일 하단 고정 신청 버튼.
 * 신청 폼(#apply)이 화면에 보이는 동안에는 숨기고, 벗어나면 나타난다.
 */
export function MobileApplyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("apply");
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/90 px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href="#apply"
        className="flex h-13 w-full items-center justify-center rounded-2xl bg-brand-600 text-[16px] font-bold text-white transition-colors hover:bg-brand-700 focus-visible:ring-4 focus-visible:ring-brand-300 focus-visible:outline-none"
      >
        무료로 내 약점 카드 받기
      </a>
    </div>
  );
}
