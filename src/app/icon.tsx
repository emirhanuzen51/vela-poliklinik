import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, borderRadius: 32, background: "#12424a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="44" height="44" viewBox="0 0 40 40" fill="none">
          <path d="M20 8 L20 30 M20 9 C27 14 29 22 28 28 L20 28 M20 13 C15 17 13 23 13 28 L20 28" stroke="#faf7f2" strokeWidth="2" strokeLinejoin="round" />
          <path d="M11 32 C16 34 24 34 29 32" stroke="#ead9c2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size
  );
}
