import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "천지문 × 내 비문학 약점 찾기 챌린지";
const description =
  "닉네임과 이메일만으로 챌린지에 신청하고, 나만의 비문학 약점 카드를 받아보세요.";

// OG 이미지 절대 URL 기준: Vercel에서는 프로덕션·프리뷰 도메인, 그 외에는 로컬 주소
const vercelHost =
  process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL
    : (process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL);

export const metadata: Metadata = {
  metadataBase: new URL(vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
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
