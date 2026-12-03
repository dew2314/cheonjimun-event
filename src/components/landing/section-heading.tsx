import type { ReactNode } from "react";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[14px] font-bold text-brand-600">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 text-[30px] leading-[1.25] font-extrabold tracking-[-0.02em] text-ink sm:text-[40px]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[16px] leading-relaxed text-ink-muted sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
