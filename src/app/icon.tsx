import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 192,
  height: 192,
};
export const contentType = "image/png";

// Favicon: GRSS logo on a white chip over IEEE navy, matching the site header.
export default async function Icon() {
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
            borderRadius: 22,
            width: 158,
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={136} height={88} />
        </div>
      </div>
    ),
    size
  );
}
