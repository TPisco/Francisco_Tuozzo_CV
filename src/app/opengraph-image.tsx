import { ImageResponse } from "next/og";
import { profile, siteUrl } from "@/data/portfolio";
import { en } from "@/i18n/en";
import { previewImage } from "@/lib/page-metadata";

export const alt = previewImage.alt;
export const size = { width: previewImage.width, height: previewImage.height };
export const contentType = "image/png";

/**
 * The picture link previews show when someone shares the site (LinkedIn,
 * Slack, iMessage, X...): the name, the role and the address, in the site's
 * cream, ink and clay. Drawn once at build time; every page names it (see
 * previewImage in lib/page-metadata.ts).
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#efe8dd",
          color: "#231f1a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: "#a4492c" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#c2603f", marginRight: 18 }} />
          {en.hero.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1.02, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#5d554b", marginTop: 28 }}>{en.hero.intro}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#5d554b" }}>
          <div style={{ display: "flex" }}>{new URL(siteUrl).host}</div>
          <div style={{ display: "flex" }}>{profile.languages.join(" · ")}</div>
        </div>
      </div>
    ),
    size,
  );
}
