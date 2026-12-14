import { ImageResponse } from "next/og";

export const alt = "The Content Canvas — creative marketing and digital solutions studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card, inherited by every route: paper, pigment and the studio's line. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3ebdd", position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: 70, top: 70, width: 300, height: 375, background: "#b95645", transform: "rotate(5deg)", display: "flex", flexDirection: "column", padding: 28, color: "#f3ebdd" }}>
          <div style={{ fontSize: 16, letterSpacing: 4, textTransform: "uppercase", opacity: 0.85 }}>thecontentcanvas</div>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 0.95, marginTop: 20, textTransform: "uppercase" }}>Marketing, but make it a story.</div>
        </div>
        <div style={{ position: "absolute", right: 300, top: 330, width: 170, height: 170, background: "#d7ad43", transform: "rotate(-7deg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: "#242321", textAlign: "center", padding: 16 }}>
          content › strategy › growth
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 70, width: "100%" }}>
          <div style={{ fontSize: 44, fontFamily: "serif", color: "#4a3f35" }}>Thecontentcanvas</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.9, color: "#242321", textTransform: "uppercase", letterSpacing: -2 }}>Every brand</div>
            <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.9, color: "#242321", textTransform: "uppercase", letterSpacing: -2 }}>has a story.</div>
            <div style={{ display: "flex", marginTop: 18 }}>
              <div style={{ fontSize: 38, background: "#d7ad43", padding: "4px 14px", color: "#242321", fontStyle: "italic", fontFamily: "serif" }}>We give it a canvas.</div>
            </div>
          </div>
          <div style={{ fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: "#5b5650" }}>Creative marketing & digital solutions</div>
        </div>
      </div>
    ),
    size,
  );
}
