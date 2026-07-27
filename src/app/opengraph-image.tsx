import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Yohanes Vito · Web3 & Mobile Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#222831",
          color: "#dfd0b8",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#948979",
          }}
        >
          Portfolio · Est. 2025
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, lineHeight: 1 }}>
            Yohanes Vito
          </div>
          <div
            style={{
              fontSize: 46,
              fontStyle: "italic",
              color: "#948979",
              marginTop: 18,
            }}
          >
            Software Engineer · Web3 & Mobile
          </div>
        </div>

        <div style={{ fontSize: 26, color: "#948979" }}>
          vitorizki37@gmail.com
        </div>
      </div>
    ),
    { ...size }
  );
}
