import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: a terracotta tile with an ivory serif "c" and mustard highlighter stroke. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#b95645", borderRadius: 14, position: "relative" }}>
        <div style={{ position: "absolute", left: 14, right: 14, bottom: 16, height: 12, background: "#d7ad43", transform: "skewX(-8deg)" }} />
        <div style={{ fontSize: 52, lineHeight: 1, color: "#f3ebdd", fontFamily: "serif", marginTop: -8 }}>c</div>
      </div>
    ),
    size,
  );
}
