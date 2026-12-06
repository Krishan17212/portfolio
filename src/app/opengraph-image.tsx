import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt = `${PROFILE.name}, ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social share image
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        color: "#f1f2ff",
        backgroundColor: "#06071a",
        backgroundImage:
          "radial-gradient(circle at 10% 10%, rgba(124,58,237,.75), transparent 55%), radial-gradient(circle at 95% 30%, rgba(219,39,119,.6), transparent 50%), radial-gradient(circle at 50% 110%, rgba(8,145,178,.6), transparent 55%)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 28,
          color: "#aeb2d4",
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            background: "#22c55e",
          }}
        />
        Open to new roles
      </div>
      <div
        style={{
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: "-0.05em",
          lineHeight: 1,
          marginTop: 24,
        }}
      >
        {PROFILE.name}
      </div>
      <div style={{ fontSize: 40, marginTop: 24, color: "#c4b5fd" }}>
        JavaScript Developer · Senior HubSpot CMS Specialist
      </div>
      <div style={{ fontSize: 30, marginTop: 20, color: "#aeb2d4" }}>
        React · Next.js · TypeScript · Node.js · HubSpot
      </div>
    </div>,
    size,
  );
}
