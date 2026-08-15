import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = "Straitline Digital — Websites, Software & Automation";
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
          backgroundColor: "#fbfaf8",
          color: "#101317",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 12, fontWeight: 600 }}>
            {site.wordmark.top}
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 18,
              marginTop: 10,
              color: "#585e68",
            }}
          >
            {site.wordmark.bottom}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 64,
            lineHeight: 1.1,
            letterSpacing: -2,
            maxWidth: 900,
          }}
        >
          Websites that bring in business.
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              height: 3,
              width: 240,
              backgroundColor: "#0e6157",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 28,
              fontSize: 22,
              color: "#585e68",
            }}
          >
            <div style={{ display: "flex" }}>{site.tagline}</div>
            <div style={{ display: "flex" }}>{site.location}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
