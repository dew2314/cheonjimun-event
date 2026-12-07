import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "천지문 × 내 비문학 약점 찾기 챌린지";
const description =
  "닉네임과 이메일만으로 챌린지에 신청하고, 나만의 비문학 약점 카드를 받아보세요.";

const PRODUCTION_URL = "https://cheonjimun-event.vercel.app";

/**
 * OG 이미지 절대 URL의 기준 주소.
 * GitHub Actions에서 `vercel build`로 빌드하면 Vercel 시스템 환경 변수가 없을 수 있으므로,
 * 프리뷰 주소를 알 수 있을 때만 그 주소를 쓰고 나머지 프로덕션 빌드는 프로덕션 주소로 고정한다.
 */
function resolveSiteUrl(): string {
  const previewHost =
    process.env.VERCEL_ENV === "preview"
      ? (process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL)
      : undefined;
  if (previewHost) return `https://${previewHost}`;
  return process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000";
}

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title,
  description,
  icons: {
    icon: { url: "/cheonjimun-icon.svg", type: "image/svg+xml" },
    apple: { url: "/apple-icon", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
