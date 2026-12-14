import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#b95645", position: "relative" }}>
        <div style={{ position: "absolute", left: 44, right: 44, bottom: 50, height: 30, background: "#d7ad43", transform: "skewX(-8deg)" }} />
        <div style={{ fontSize: 150, lineHeight: 1, color: "#f3ebdd", fontFamily: "serif", marginTop: -24 }}>c</div>
      </div>
    ),
    size,
  );
}
