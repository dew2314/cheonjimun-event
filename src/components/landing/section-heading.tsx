import type { ReactNode } from "react";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="inline-flex items-center gap-2 text-[14px] font-bold text-brand-600">
        <span aria-hidden className="h-0.5 w-4 rounded-full bg-brand-500" />
        {eyebrow}
      </p>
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
