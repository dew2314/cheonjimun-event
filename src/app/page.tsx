import { Hero } from "@/components/landing/hero";
import { SiteHeader } from "@/components/landing/site-header";

export default function Home() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1000px] overflow-hidden bg-brand-50 mask-b-from-60% mask-b-to-100%"
      >
        <div className="absolute -top-40 -left-40 size-[640px] rounded-full bg-brand-200/70 blur-[120px]" />
        <div className="absolute top-96 -right-32 size-[480px] rounded-full bg-accent-100 blur-[100px]" />
      </div>

      <SiteHeader />
      <main>
        <Hero />
      </main>
    </>
  );
}
