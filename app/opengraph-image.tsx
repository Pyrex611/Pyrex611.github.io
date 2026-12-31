import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["Next.js", "Python", "TypeScript", "Voice AI", "PyTorch", "AWS + GCP"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(760px 560px at 88% 4%, rgba(59,130,246,0.5), rgba(5,7,12,0) 70%), radial-gradient(640px 520px at 4% 100%, rgba(139,92,246,0.36), rgba(5,7,12,0) 70%), #05070c",
          color: "#f8fafc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 18,
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              P
            </div>
            <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>pyrexx.vercel.app</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(255,255,255,0.05)",
              fontSize: 22,
              color: "#cbd5e1",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#34d399" }} />
            Open to new projects
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#93c5fd",
              fontWeight: 600,
            }}
          >
            Forward Deployed Engineer
          </div>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -3.5, lineHeight: 1.02 }}>
            Clifford Sesugh Bulya
          </div>
          <div style={{ fontSize: 36, color: "#cbd5e1", letterSpacing: -0.5 }}>
            AI/ML · Full-Stack · Voice AI · Multi-tenant SaaS
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.06)",
                fontSize: 24,
                color: "#cbd5e1",
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
