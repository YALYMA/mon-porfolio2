import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const runtime = "edge";
export const alt = `${site.name} — Portfolio développeur`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0e1a",
          color: "#e7ecf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#34d1bf", fontSize: 24 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: "#34d399" }} />
          Disponible pour un poste
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 24 }}>
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#8896ab", marginTop: 12 }}>
          {site.role} — {site.location}
        </div>
      </div>
    ),
    { ...size }
  );
}
