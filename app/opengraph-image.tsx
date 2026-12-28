import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "RP Digital — Siti web, app, AI e digital marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function OpenGraphImage() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/images/logo.png"))).toString("base64")}`;
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#09090b", color: "#f5f4f1", padding: 66, borderTop: "12px solid #ee283c", borderBottom: "12px solid #ee283c" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* The original RP Digital logo is kept intact. */}
        <img src={logo} width={225} height={150} alt="RP Digital" style={{ objectFit: "contain" }} />
        <div style={{ display: "flex", fontSize: 24, color: "#b0aeb3", letterSpacing: 4 }}>RICCARDO PELLEGRINO</div>
      </div>
      <div style={{ display: "flex", fontSize: 72, fontWeight: 700, marginTop: 16, letterSpacing: -3 }}>Trasformo idee</div>
      <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: "#ee283c", letterSpacing: -3 }}>in risultati.</div>
      <div style={{ display: "flex", width: 110, height: 6, background: "#ee283c", marginTop: 28, marginBottom: 22 }} />
      <div style={{ display: "flex", fontSize: 31 }}>Siti web · App · AI · Digital marketing</div>
      <div style={{ display: "flex", fontSize: 23, color: "#b0aeb3", marginTop: 19 }}>rpdigital.it</div>
    </div>, size,
  );
}
