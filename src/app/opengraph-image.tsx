import { ImageResponse } from "next/og";

import { EVENT } from "@/lib/event";
import { createWeaknessCard } from "@/lib/event-application/weakness-card";
import { pretendardFonts } from "@/lib/og/fonts";

export const alt = `천지문 × ${EVENT.name} — 읽었는데 왜 틀릴까? 나만의 비문학 약점 카드를 받아보세요.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const color = {
  ink: "#1b1838",
  inkMuted: "#5d5a73",
  line: "#e3dff2",
  brand50: "#f6f3ff",
  brand100: "#ece6ff",
  brand600: "#5f41cc",
  accent400: "#ffc933",
};

const sample = createWeaknessCard("science", "inference");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: `linear-gradient(135deg, #ffffff 0%, ${color.brand50} 55%, ${color.brand100} 100%)`,
          fontFamily: "Pretendard",
          color: color.ink,
          wordBreak: "keep-all",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 580 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "flex",
                padding: "6px 16px",
                borderRadius: 999,
                background: color.accent400,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              EVENT
            </div>
            <div
              style={{
                display: "flex",
                padding: "6px 16px",
                borderRadius: 999,
                background: color.ink,
                color: "#ffffff",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {EVENT.periodFullLabel}
            </div>
          </div>
          <div style={{ marginTop: 36, fontSize: 28, fontWeight: 600, color: color.brand600 }}>
            {`천지문 × ${EVENT.name}`}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 12,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            <span>읽었는데 왜</span>
            <span style={{ color: color.brand600 }}>틀릴까?</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, fontWeight: 600, color: color.inkMuted }}>
            1분 신청하고 나만의 약점 카드 받기
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 430,
            padding: 36,
            borderRadius: 32,
            background: "#ffffff",
            border: `2px solid ${color.line}`,
            boxShadow: "0 24px 60px -20px rgba(76, 51, 168, 0.35)",
            transform: "rotate(2deg)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                padding: "4px 12px",
                borderRadius: 8,
                background: color.brand100,
                color: color.brand600,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              MY 약점 카드
            </div>
            <div style={{ fontSize: 18, fontWeight: 600, color: color.inkMuted }}>
              {`${sample.questionType.label} · ${sample.area.label}`}
            </div>
          </div>
          <div style={{ marginTop: 24, fontSize: 32, fontWeight: 800, lineHeight: 1.35 }}>
            {sample.title}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 20,
              fontWeight: 600,
              lineHeight: 1.55,
              color: color.inkMuted,
            }}
          >
            {sample.diagnosis}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: pretendardFonts,
    },
  );
}
