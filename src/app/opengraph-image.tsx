import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vela Ağız ve Diş Sağlığı Polikliniği — Çankaya, Ankara";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, background: "#faf7f2", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, borderBottom: "18px solid #12424a" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#8f6236" }}>VELA · ÇANKAYA, ANKARA</div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "serif", fontSize: 100, lineHeight: 1.04, color: "#172426" }}>
          <span>Sekiz uzmanlık,</span>
          <span style={{ color: "#12424a" }}>tek bir ayrıcalık.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#5d6a6b" }}>Cerrahi · Ortodonti · Pedodonti · Periodontoloji · Endodonti · Protetik</div>
      </div>
    ),
    size
  );
}
