import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

// Apple touch icon: same chip-on-navy mark as icon.tsx (iOS rounds corners).
export default async function AppleIcon() {
  const logo = await readFile(join(process.cwd(), "public/grss-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#094075",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            borderRadius: 20,
            width: 148,
            height: 112,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={128} height={83} />
        </div>
      </div>
    ),
    size
  );
}
