import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { logoSvg } from "@/components/brand/logo";

/** Social preview size used by LinkedIn, X, Slack, WhatsApp and others. */
export const ogSize = { width: 1200, height: 630 };

// Read once at module scope (fonts don't depend on the request).
// Static (non-variable) files: the image renderer cannot read variable fonts.
// The OFL licence files sit beside them in assets/fonts.
const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Manrope-SemiBold.ttf")),
  readFile(join(process.cwd(), "assets/fonts/IBMPlexMono-Regular.ttf")),
]);

const INK = "#111618";
const IVORY = "#F5F3ED";
const CITRON = "#D6F268";
const MUTED = "#A9B1B4";

type OgCard = {
  /** Small mono label at the bottom, e.g. "Technology consulting & engineering". */
  label: string;
  /** First headline line (ivory). */
  title: string;
  /** Optional second line (citron). */
  accent?: string;
  /** Optional supporting sentence. */
  body?: string;
};

/** Renders a Senvar social card in the site's dark style. */
export async function ogImage({ label, title, accent, body }: OgCard) {
  const [manrope, plexMono] = await fonts;
  const logo = `data:image/svg+xml;utf8,${encodeURIComponent(logoSvg(IVORY))}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: INK,
          backgroundImage:
            "radial-gradient(circle at 8% 10%, rgba(58,110,120,0.35), transparent 45%), radial-gradient(circle at 92% 95%, rgba(214,242,104,0.10), transparent 40%)",
          color: IVORY,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={logo} width={208} height={50} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Manrope", fontSize: 88, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.02 }}>
            {title}
          </div>
          {accent && (
            <div style={{ fontFamily: "Manrope", fontSize: 88, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.02, color: CITRON }}>
              {accent}
            </div>
          )}
          {body && (
            <div style={{ marginTop: 28, maxWidth: 860, fontFamily: "Manrope", fontSize: 30, lineHeight: 1.4, color: MUTED }}>
              {body}
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Plex Mono", fontSize: 22, letterSpacing: "0.08em", textTransform: "uppercase", color: MUTED }}>
          <div style={{ width: 12, height: 12, backgroundColor: CITRON }} />
          {label}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Manrope", data: manrope, weight: 600, style: "normal" },
        { name: "Plex Mono", data: plexMono, weight: 400, style: "normal" },
      ],
    },
  );
}
