import { ImageResponse } from "next/og"

// The share image LinkedIn, Slack, X and iMessage show when someone
// pastes a link to any page. Rendered once at build time.
export const alt = "Waskar Paulino: software engineer, speaker and DJ in Philadelphia"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: "80px",
          background: "#0c0a09",
          color: "#f5f5f4",
        }}
      >
        <div style={{ width: "120px", height: "6px", background: "#fbbf24" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Waskar Paulino
          </div>
          <div style={{ marginTop: 24, fontSize: 40, color: "#a8a29e" }}>
            Software Engineer · Speaker · DJ
          </div>
        </div>
        <div style={{ fontSize: 30, color: "#fbbf24" }}>waskarpaulino.com</div>
      </div>
    ),
    size,
  )
}
