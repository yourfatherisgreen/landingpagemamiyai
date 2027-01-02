import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og.js";

const ROOT = process.cwd();
const OUTPUT_PATH = path.join(ROOT, "public", "og-image.jpg");

async function loadFont(filename) {
  const fontPath = path.join("C:\\Windows\\Fonts", filename);
  return readFile(fontPath);
}

async function main() {
  const [logoBuf, photoRawBuf, fontRegular, fontSemiBold, fontBold] =
    await Promise.all([
      readFile(path.join(ROOT, "public", "images", "logo.png")),
      readFile(path.join(ROOT, "public", "images", "kegiatan-bersama-1.jpeg")),
      loadFont("segoeui.ttf"),
      loadFont("seguisb.ttf").catch(() => loadFont("segoeuib.ttf")),
      loadFont("segoeuib.ttf"),
    ]);

  // Preserve the natural 3:2 landscape framing of kegiatan-bersama-1.jpeg inside a 540x390 frame
  // so the building sign ("PERGURUAN MAMIYAI / SMA MAMIYAI AL-ITTIHADIYAH") and students remain intact.
  const photoMeta = await sharp(photoRawBuf).metadata();
  const srcW = photoMeta.width ?? 2000;
  const srcH = photoMeta.height ?? 1333;

  const cropW = Math.round(srcW * 0.94);
  const cropH = Math.round(srcH * 0.86);
  const cropLeft = Math.round((srcW - cropW) / 2);
  const cropTop = Math.round(srcH * 0.04);

  const photoPanelBuf = await sharp(photoRawBuf)
    .extract({ left: cropLeft, top: cropTop, width: cropW, height: cropH })
    .resize(540, 396, { fit: "cover", position: "center" })
    .sharpen({ sigma: 0.7 })
    .jpeg({ quality: 92 })
    .toBuffer();

  const logoResizedBuf = await sharp(logoBuf)
    .resize(120, 120, {
      fit: "contain",
      background: { r: 251, g: 249, b: 241, alpha: 0 },
    })
    .png()
    .toBuffer();

  const logoDataUri = `data:image/png;base64,${logoResizedBuf.toString("base64")}`;
  const photoDataUri = `data:image/jpeg;base64,${photoPanelBuf.toString("base64")}`;

  const tree = {
    type: "div",
    props: {
      style: {
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "row",
        backgroundColor: "#0A3629",
        color: "#FBF9F1",
        fontFamily: "BrandSans",
        position: "relative",
        overflow: "hidden",
      },
      children: [
        // Left editorial column (610px)
        {
          type: "div",
          props: {
            style: {
              width: "610px",
              height: "630px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "46px 32px 46px 52px",
              backgroundColor: "#0A3629",
            },
            children: [
              // Top institutional lockup
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          width: "70px",
                          height: "70px",
                          borderRadius: "9999px",
                          backgroundColor: "#FBF9F1",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "8px",
                          flexShrink: 0,
                        },
                        children: {
                          type: "img",
                          props: {
                            src: logoDataUri,
                            width: 54,
                            height: 54,
                            style: { objectFit: "contain" },
                          },
                        },
                      },
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                        },
                        children: [
                          {
                            type: "span",
                            props: {
                              style: {
                                fontSize: "24px",
                                fontWeight: 700,
                                color: "#FBF9F1",
                                letterSpacing: "-0.015em",
                                lineHeight: 1.15,
                              },
                              children: "SMAS Mamiyai",
                            },
                          },
                          {
                            type: "span",
                            props: {
                              style: {
                                fontSize: "17px",
                                fontWeight: 600,
                                color: "#C7E3D7",
                                marginTop: "3px",
                              },
                              children: "Al Ittihadiyah Medan",
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },

              // Middle focal block: real SPMB status + editorial headline + motto
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        },
                        children: [
                          {
                            type: "span",
                            props: {
                              style: {
                                backgroundColor: "#FACC15",
                                color: "#1C2621",
                                fontSize: "16px",
                                fontWeight: 700,
                                padding: "6px 15px",
                                borderRadius: "6px",
                                letterSpacing: "0.04em",
                              },
                              children: "SPMB 2027/2028 DIBUKA",
                            },
                          },
                          {
                            type: "span",
                            props: {
                              style: {
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#C7E3D7",
                              },
                              children: "Terakreditasi B",
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          fontSize: "46px",
                          fontWeight: 700,
                          lineHeight: 1.1,
                          letterSpacing: "-0.025em",
                          color: "#FBF9F1",
                          display: "flex",
                          flexDirection: "column",
                        },
                        children:
                          "Sekolah Islami yang Membimbing Siswa Lebih Dekat",
                      },
                    },
                    {
                      type: "span",
                      props: {
                        style: {
                          fontSize: "17px",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          color: "#FACC15",
                        },
                        children: "BERIMAN  ·  BERAKHLAK  ·  BERPRESTASI",
                      },
                    },
                  ],
                },
              },

              // Bottom grounded address & schedule metadata
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    borderTop: "1px solid rgba(251, 249, 241, 0.22)",
                    paddingTop: "16px",
                  },
                  children: [
                    {
                      type: "span",
                      props: {
                        style: {
                          fontSize: "18px",
                          fontWeight: 600,
                          color: "#FBF9F1",
                        },
                        children: "Jl. Bromo No. 25, Medan Area, Kota Medan",
                      },
                    },
                    {
                      type: "span",
                      props: {
                        style: {
                          fontSize: "16px",
                          fontWeight: 400,
                          color: "#C7E3D7",
                        },
                        children: "Gelombang 1: 1 Jan - 1 Apr 2027  ·  07.15-15.00 WIB",
                      },
                    },
                  ],
                },
              },
            ],
          },
        },

        // Right archival-paper framed photo plate (590px)
        {
          type: "div",
          props: {
            style: {
              width: "590px",
              height: "630px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "36px 40px 36px 8px",
              backgroundColor: "#0A3629",
            },
            children: {
              type: "div",
              props: {
                style: {
                  width: "542px",
                  backgroundColor: "#FBF9F1",
                  borderRadius: "14px",
                  padding: "14px 14px 18px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                },
                children: [
                  {
                    type: "div",
                    props: {
                      style: {
                        width: "514px",
                        height: "378px",
                        borderRadius: "8px",
                        overflow: "hidden",
                        display: "flex",
                      },
                      children: {
                        type: "img",
                        props: {
                          src: photoDataUri,
                          width: 514,
                          height: 378,
                          style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          },
                        },
                      },
                    },
                  },
                  {
                    type: "div",
                    props: {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0px 4px",
                      },
                      children: [
                        {
                          type: "div",
                          props: {
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              gap: "2px",
                            },
                            children: [
                              {
                                type: "span",
                                props: {
                                  style: {
                                    fontSize: "17px",
                                    fontWeight: 700,
                                    color: "#1C2621",
                                  },
                                  children: "Siswa & Pendidik SMAS Mamiyai",
                                },
                              },
                              {
                                type: "span",
                                props: {
                                  style: {
                                    fontSize: "14px",
                                    fontWeight: 400,
                                    color: "#4B5851",
                                  },
                                  children:
                                    "Pembinaan akademik terarah & akhlak Islami",
                                },
                              },
                            ],
                          },
                        },
                        {
                          type: "span",
                          props: {
                            style: {
                              fontSize: "14px",
                              fontWeight: 700,
                              color: "#0A3629",
                              backgroundColor: "#EEF4F0",
                              padding: "6px 12px",
                              borderRadius: "6px",
                            },
                            children: "Medan Area",
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          },
        },
      ],
    },
  };

  const response = new ImageResponse(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "BrandSans", data: fontRegular, weight: 400, style: "normal" },
      { name: "BrandSans", data: fontSemiBold, weight: 600, style: "normal" },
      { name: "BrandSans", data: fontBold, weight: 700, style: "normal" },
    ],
  });

  const pngBuffer = Buffer.from(await response.arrayBuffer());

  // Convert to WhatsApp-optimized baseline JPEG (< 200 KB) for guaranteed full-size link preview
  await sharp(pngBuffer)
    .jpeg({ quality: 84, mozjpeg: true, progressive: false })
    .toFile(OUTPUT_PATH);

  const info = await stat(OUTPUT_PATH);
  const meta = await sharp(OUTPUT_PATH).metadata();
  console.log(
    `Generated ${OUTPUT_PATH}: ${meta.width}x${meta.height}, ${meta.format}, ${(info.size / 1024).toFixed(1)} KB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
