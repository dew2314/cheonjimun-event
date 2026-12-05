export function BrandIcon({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- 작은 벡터 로고라 next/image 최적화가 필요 없다.
    <img src="/cheonjimun-icon.svg" alt="" width={32} height={32} className={className} />
  );
}
