import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "SMAS Mamiyai Al Ittihadiyah Medan - SPMB T.A. 2027/2028 Dibuka";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "logo.png")
  );
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A3629",
          color: "#FBF9F1",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar: Logo + Institutional Name + Accreditation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "84px",
                height: "84px",
                borderRadius: "9999px",
                backgroundColor: "#FBF9F1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoDataUri}
                alt="Logo SMAS Mamiyai"
                width={64}
                height={64}
                style={{ objectFit: "contain" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#FBF9F1",
                  letterSpacing: "-0.01em",
                }}
              >
                SMAS Mamiyai Al Ittihadiyah
              </span>
              <span style={{ fontSize: "18px", color: "#C7E3D7", marginTop: "4px" }}>
                Jl. Bromo No. 25, Kec. Medan Area, Kota Medan
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "9999px",
              backgroundColor: "#FACC15",
              color: "#1C2621",
              padding: "10px 24px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            SPMB T.A. 2027/2028
          </div>
        </div>

        {/* Center Main Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#FACC15",
            }}
          >
            BERIMAN  ·  BERAKHLAK  ·  BERPRESTASI
          </span>
          <span
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.14,
              letterSpacing: "-0.02em",
              color: "#FBF9F1",
            }}
          >
            Sekolah Menengah Atas Islami yang Membimbing Siswa Lebih Dekat
          </span>
        </div>

        {/* Bottom institutional strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(251, 249, 241, 0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#C7E3D7",
          }}
        >
          <span>Terakreditasi B  ·  Gelombang 1: 1 Januari - 1 April 2027</span>
          <span style={{ color: "#FBF9F1", fontWeight: 600 }}>
            smasmamiyaialittihadiyah.sch.id
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
