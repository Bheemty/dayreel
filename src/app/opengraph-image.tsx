import { ImageResponse } from "next/og";

export const alt = "DayReel — Every day leaves a frame.";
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
          backgroundColor: "#101319",
          color: "#F1EFE9",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top Masthead */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                backgroundColor: "#171B24",
                border: "1px solid #262C3A",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "5px",
                padding: "10px",
                position: "relative",
              }}
            >
              <div style={{ width: "20px", height: "6px", borderRadius: "999px", backgroundColor: "#7FB0FF" }} />
              <div style={{ width: "28px", height: "6px", borderRadius: "999px", backgroundColor: "#7FB0FF", opacity: 0.72 }} />
              <div style={{ width: "18px", height: "6px", borderRadius: "999px", backgroundColor: "#7FB0FF", opacity: 0.42 }} />
              <div
                style={{
                  width: "9px",
                  height: "9px",
                  borderRadius: "999px",
                  backgroundColor: "#F07963",
                  position: "absolute",
                  top: "10px",
                  right: "8px",
                }}
              />
            </div>
            <div style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "-0.03em", color: "#F1EFE9" }}>
              DayReel
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#1B2942",
              color: "#7FB0FF",
              border: "1px solid #2A3D61",
              borderRadius: "999px",
              padding: "8px 18px",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            DAILY PROOF OF WORK
          </div>
        </div>

        {/* Center Hero Split */}
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: "48px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "58%" }}>
            <div
              style={{
                fontSize: "74px",
                fontWeight: 800,
                lineHeight: 0.94,
                letterSpacing: "-0.045em",
                color: "#F1EFE9",
              }}
            >
              Every day leaves a frame.
            </div>
            <div style={{ fontSize: "24px", lineHeight: 1.42, color: "#B5BAC6" }}>
              One honest win a day for designers, engineers, analysts, writers, and builders — compiled into a living reel &amp; Friday recap poster.
            </div>
          </div>

          {/* Mini 3-Artifact Preview Stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", width: "38%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#171B24",
                border: "1px solid #262C3A",
                borderRadius: "12px",
                padding: "18px 22px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#7FB0FF" }}>CURRENT STREAK</div>
                <div style={{ fontSize: "38px", fontWeight: 800, color: "#F1EFE9" }}>19 days</div>
              </div>
              <div
                style={{
                  backgroundColor: "#1D4ED8",
                  color: "#F6F3EC",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  fontSize: "18px",
                  fontWeight: 700,
                }}
              >
                7 / 5
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#1D4ED8",
                  color: "#F6F3EC",
                  borderRadius: "12px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div style={{ fontSize: "13px", color: "#C9D8F7", fontWeight: 700 }}>MULTI-TAG</div>
                <div style={{ fontSize: "20px", fontWeight: 700 }}>Lighting · Grade</div>
              </div>
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#F6F3EC",
                  color: "#141820",
                  borderRadius: "12px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div style={{ fontSize: "13px", color: "#1D4ED8", fontWeight: 700 }}>FRIDAY RECAP</div>
                <div style={{ fontSize: "20px", fontWeight: 800 }}>1080×1350</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #262C3A",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#939BAA",
          }}
        >
          <div style={{ color: "#7FB0FF", fontWeight: 700 }}>dayreel.app</div>
          <div>Tailored to every tech &amp; creative role · Free forever tier</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
