import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "천지문 × 내 비문학 약점 찾기 챌린지";
const description =
  "닉네임과 이메일만으로 챌린지에 신청하고, 나만의 비문학 약점 카드를 받아보세요.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ko_KR",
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
