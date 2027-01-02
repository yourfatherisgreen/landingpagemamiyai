#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const DATA_FILE = path.join(ROOT_DIR, "src", "data", "kegiatan.json");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const KEGIATAN_PHOTO_DIR = path.join(PUBLIC_DIR, "images", "kegiatan");
const KEGIATAN_VIDEO_DIR = path.join(PUBLIC_DIR, "videos", "kegiatan");

const DEFAULT_FALLBACK_PHOTO = "/images/hero-sekolah.jpeg";

const CATEGORIES = [
  "Akademik",
  "Kegiatan Sekolah",
  "Keagamaan & Karakter",
  "Ekstrakurikuler",
  "Prestasi",
  "SPMB 2027/2028",
];

const LINK_PRESETS = [
  { href: "/ekstrakurikuler", label: "Lihat kegiatan siswa" },
  { href: "/prestasi", label: "Lihat catatan prestasi" },
  { href: "/struktur-organisasi", label: "Lihat pimpinan & guru" },
  { href: "/#spmb", label: "Lihat alur pendaftaran" },
];

const ALLOWED_IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const ALLOWED_VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v", ".ogg"]);

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatTodayId() {
  const now = new Date();
  return `${now.getDate()} ${MONTHS_ID[now.getMonth()]} ${now.getFullYear()}`;
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function makeUniqueId(baseSlug, items, ignoreId = null) {
  const cleanBase = baseSlug || "kegiatan";
  const existing = new Set(
    items.filter((m) => m.id !== ignoreId).map((m) => m.id)
  );
  if (!existing.has(cleanBase)) return cleanBase;
  let counter = 2;
  while (existing.has(`${cleanBase}-${counter}`)) {
    counter += 1;
  }
  return `${cleanBase}-${counter}`;
}

function cleanUserPath(rawPath) {
  if (!rawPath) return "";
  let cleaned = rawPath.trim();
  if (cleaned.startsWith("& ")) {
    cleaned = cleaned.slice(2).trim();
  }
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return cleaned;
}

async function fileExists(filePath) {
  try {
    const stat = await fs.stat(filePath);
    return stat.isFile();
  } catch {
    return false;
  }
}

async function loadItems() {
  const raw = await fs.readFile(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error(`Format ${DATA_FILE} tidak valid (harus berupa array).`);
  }
  return parsed;
}

async function saveItems(items) {
  const json = `${JSON.stringify(items, null, 2)}\n`;
  await fs.writeFile(DATA_FILE, json, "utf8");
}

function getItemPhotos(item) {
  if (Array.isArray(item.images) && item.images.length > 0) {
    return item.images;
  }
  return item.imageSrc ? [item.imageSrc] : [];
}

function getItemVideos(item) {
  if (Array.isArray(item.videos) && item.videos.length > 0) {
    return item.videos;
  }
  return item.videoSrc ? [item.videoSrc] : [];
}

async function processPhoto(photoInput, itemId, photoNumber) {
  const cleaned = cleanUserPath(photoInput);
  if (!cleaned) return null;

  if (cleaned.startsWith("/images/")) {
    const existingPublicFile = path.join(PUBLIC_DIR, cleaned.slice(1));
    if (!(await fileExists(existingPublicFile))) {
      throw new Error(
        `File foto tidak ditemukan di public: ${existingPublicFile}`
      );
    }
    const ext = path.extname(existingPublicFile).toLowerCase();
    if (!ALLOWED_IMAGE_EXTS.has(ext)) {
      throw new Error(
        `Ekstensi foto tidak didukung (${ext}). Gunakan: ${[...ALLOWED_IMAGE_EXTS].join(", ")}`
      );
    }
    return cleaned;
  }

  const resolvedSource = path.resolve(cleaned);
  if (!(await fileExists(resolvedSource))) {
    throw new Error(`File foto tidak ditemukan: ${resolvedSource}`);
  }

  const ext = path.extname(resolvedSource).toLowerCase();
  if (!ALLOWED_IMAGE_EXTS.has(ext)) {
    throw new Error(
      `Ekstensi foto tidak didukung (${ext}). Gunakan: ${[...ALLOWED_IMAGE_EXTS].join(", ")}`
    );
  }

  await fs.mkdir(KEGIATAN_PHOTO_DIR, { recursive: true });
  const targetFileName = `${itemId}-${photoNumber}${ext}`;
  const targetPath = path.join(KEGIATAN_PHOTO_DIR, targetFileName);

  if (path.resolve(resolvedSource).toLowerCase() !== targetPath.toLowerCase()) {
    await fs.copyFile(resolvedSource, targetPath);
  }

  return `/images/kegiatan/${targetFileName}`;
}

async function processVideo(videoInput, itemId, videoNumber) {
  const cleaned = cleanUserPath(videoInput);
  if (!cleaned) return null;

  if (cleaned.startsWith("/videos/")) {
    const existingPublicFile = path.join(PUBLIC_DIR, cleaned.slice(1));
    if (!(await fileExists(existingPublicFile))) {
      throw new Error(
        `File video tidak ditemukan di public: ${existingPublicFile}`
      );
    }
    const ext = path.extname(existingPublicFile).toLowerCase();
    if (!ALLOWED_VIDEO_EXTS.has(ext)) {
      throw new Error(
        `Ekstensi video tidak didukung (${ext}). Gunakan: ${[...ALLOWED_VIDEO_EXTS].join(", ")}`
      );
    }
    return cleaned;
  }

  const resolvedSource = path.resolve(cleaned);
  if (!(await fileExists(resolvedSource))) {
    throw new Error(`File video tidak ditemukan: ${resolvedSource}`);
  }

  const ext = path.extname(resolvedSource).toLowerCase();
  if (!ALLOWED_VIDEO_EXTS.has(ext)) {
    throw new Error(
      `Ekstensi video tidak didukung (${ext}). Gunakan: ${[...ALLOWED_VIDEO_EXTS].join(", ")}`
    );
  }

  await fs.mkdir(KEGIATAN_VIDEO_DIR, { recursive: true });
  const targetFileName = `${itemId}-video-${videoNumber}${ext}`;
  const targetPath = path.join(KEGIATAN_VIDEO_DIR, targetFileName);

  if (path.resolve(resolvedSource).toLowerCase() !== targetPath.toLowerCase()) {
    await fs.copyFile(resolvedSource, targetPath);
  }

  return `/videos/kegiatan/${targetFileName}`;
}

async function maybeDeleteManagedVideos(videoList, allRemainingItems) {
  const usedElsewhere = new Set(
    allRemainingItems.flatMap((item) => getItemVideos(item))
  );
  const deleted = [];

  for (const videoSrc of videoList) {
    if (!videoSrc || !videoSrc.startsWith("/videos/kegiatan/")) continue;
    if (usedElsewhere.has(videoSrc)) continue;

    const targetPath = path.join(PUBLIC_DIR, videoSrc.slice(1));
    if (await fileExists(targetPath)) {
      await fs.unlink(targetPath);
      deleted.push(videoSrc);
    }
  }

  return deleted;
}

async function maybeDeleteManagedPhotos(photoList, allRemainingItems) {
  const usedElsewhere = new Set(
    allRemainingItems.flatMap((item) => getItemPhotos(item))
  );
  const deleted = [];

  for (const photoSrc of photoList) {
    if (!photoSrc || !photoSrc.startsWith("/images/kegiatan/")) continue;
    if (usedElsewhere.has(photoSrc)) continue;

    const targetPath = path.join(PUBLIC_DIR, photoSrc.slice(1));
    if (await fileExists(targetPath)) {
      await fs.unlink(targetPath);
      deleted.push(photoSrc);
    }
  }

  return deleted;
}

function matchCategory(raw) {
  const inputStr = String(raw || "").trim();
  const byNumber = Number(inputStr);
  if (Number.isInteger(byNumber) && byNumber >= 1 && byNumber <= CATEGORIES.length) {
    return CATEGORIES[byNumber - 1];
  }
  const found = CATEGORIES.find(
    (c) => c.toLowerCase() === inputStr.toLowerCase()
  );
  return found || null;
}

function printItems(items, filterCategory = null) {
  const filtered = filterCategory
    ? items.filter(
        (item) => item.category.toLowerCase() === filterCategory.toLowerCase()
      )
    : items;

  console.log(`\n=== Daftar Kegiatan (${filtered.length}) ===`);
  if (filtered.length === 0) {
    console.log("  (belum ada data)");
    return;
  }

  filtered.forEach((item, idx) => {
    const photos = getItemPhotos(item);
    const videos = getItemVideos(item);
    const videoInfo =
      videos.length > 0 ? ` | Video: ${videos.length} (${videos.join(", ")})` : "";
    console.log(
      `  ${idx + 1}. [${item.id}] ${item.title}\n` +
        `     Kategori: ${item.category} | Tanggal: ${item.date} | Foto: ${photos.length} (${photos.join(", ")})${videoInfo}\n` +
        `     Link: ${item.href} ("${item.linkLabel}")`
    );
  });
}

function parseCliArgs(argv) {
  const args = argv.slice(2);
  if (args.length === 0) {
    return { command: "interactive", flags: {}, photos: [], videos: [] };
  }

  if (args[0] === "-h" || args[0] === "--help" || args[0] === "help") {
    return { command: "help", flags: {}, photos: [], videos: [] };
  }

  const command = args[0];
  const flags = {};
  const photos = [];
  const videos = [];

  for (let i = 1; i < args.length; i += 1) {
    const token = args[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = args[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        if (key === "photo") {
          photos.push(next);
        } else if (key === "photos") {
          next
            .split(",")
            .map((p) => p.trim())
            .filter(Boolean)
            .forEach((p) => photos.push(p));
        } else if (key === "video") {
          videos.push(next);
        } else if (key === "videos") {
          next
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean)
            .forEach((v) => videos.push(v));
        } else {
          flags[key] = next;
        }
        i += 1;
      }
    }
  }

  return { command, flags, photos, videos };
}

function printHelp() {
  console.log(`
Kelola Data Kabar & Kegiatan Terbaru (SMAS Mamiyai Al Ittihadiyah)

Mode Interaktif (disarankan):
  npm run kegiatan

Mode Perintah Langsung (CLI):
  npm run kegiatan -- list [--category "<Kategori>"]

  npm run kegiatan -- add \\
    --category "<Kategori>" \\
    --title "<Judul Kegiatan>" \\
    --summary "<Ringkasan 2-3 kalimat>" \\
    [--date "30 Desember 2026"] \\
    [--photo "<foto-1.jpg>" --photo "<foto-2.jpg>"] \\
    [--photos "<foto-1.jpg>,<foto-2.jpg>"] \\
    [--video "<video-1.mp4>" --video "<video-2.mp4>"] \\
    [--videos "<video-1.mp4>,<video-2.mp4>"] \\
    [--alt "<Keterangan foto>"] \\
    [--href "/ekstrakurikuler"] \\
    [--link-label "Lihat kegiatan siswa"] \\
    [--id "<slug-unik>"]

  npm run kegiatan -- remove --id "<id>" [--delete-photos]

Kategori yang tersedia:
  ${CATEGORIES.map((c, i) => `${i + 1}. ${c}`).join("\n  ")}

Catatan Foto:
  - Bisa input 1 atau banyak foto sekaligus (otomatis disalin ke public/images/kegiatan/).
  - Format yang didukung: .jpg, .jpeg, .png, .webp, .avif.
  - Di mode interaktif, Anda bisa langsung drag & drop file foto satu per satu ke terminal.
`);
}

async function runCliAdd(flags, rawPhotos, rawVideos = []) {
  const category = matchCategory(flags.category);
  if (!category) {
    throw new Error(
      `--category wajib diisi dengan salah satu:\n  - ${CATEGORIES.join("\n  - ")}`
    );
  }

  const title = String(flags.title || "").trim();
  if (!title) throw new Error("--title wajib diisi.");

  const summary = String(flags.summary || "").trim();
  if (!summary) throw new Error("--summary wajib diisi.");

  const date = flags.date ? String(flags.date).trim() : formatTodayId();
  const items = await loadItems();

  const rawId = flags.id ? slugify(String(flags.id)) : slugify(title);
  const id = makeUniqueId(rawId, items);

  const savedPhotos = [];
  for (let i = 0; i < rawPhotos.length; i += 1) {
    const processed = await processPhoto(rawPhotos[i], id, i + 1);
    if (processed) savedPhotos.push(processed);
  }
  if (savedPhotos.length === 0) {
    savedPhotos.push(DEFAULT_FALLBACK_PHOTO);
  }

  const savedVideos = [];
  for (let i = 0; i < rawVideos.length; i += 1) {
    const processed = await processVideo(rawVideos[i], id, i + 1);
    if (processed) savedVideos.push(processed);
  }

  const href = flags.href ? String(flags.href).trim() : "/ekstrakurikuler";
  const matchedPreset = LINK_PRESETS.find((p) => p.href === href);
  const linkLabel = flags["link-label"]
    ? String(flags["link-label"]).trim()
    : matchedPreset?.label || "Lihat selengkapnya";

  const imageAlt = flags.alt
    ? String(flags.alt).trim()
    : `Dokumentasi ${title}`;

  const newItem = {
    id,
    category,
    date,
    title,
    summary,
    imageSrc: savedPhotos[0],
    images: savedPhotos,
    ...(savedVideos.length > 0
      ? { videoSrc: savedVideos[0], videos: savedVideos }
      : {}),
    imageAlt,
    href,
    linkLabel,
  };

  items.unshift(newItem);
  await saveItems(items);

  console.log("\nBerhasil menambahkan kegiatan baru (posisi paling atas):");
  console.log(JSON.stringify(newItem, null, 2));
}

async function runCliRemove(flags) {
  const id = String(flags.id || "").trim();
  if (!id) throw new Error("--id wajib diisi untuk menghapus kegiatan.");

  const items = await loadItems();
  const idx = items.findIndex((m) => m.id === id);
  if (idx === -1) {
    throw new Error(`Kegiatan dengan id "${id}" tidak ditemukan.`);
  }

  const [removed] = items.splice(idx, 1);
  await saveItems(items);

  let deletedPhotos = [];
  let deletedVideos = [];
  if (flags["delete-photos"] || flags["delete-photo"]) {
    deletedPhotos = await maybeDeleteManagedPhotos(getItemPhotos(removed), items);
    deletedVideos = await maybeDeleteManagedVideos(getItemVideos(removed), items);
  }

  console.log(`\nBerhasil menghapus: [${removed.id}] ${removed.title}`);
  if (deletedPhotos.length > 0) {
    console.log(`Foto ikut dihapus: ${deletedPhotos.map((p) => `public${p}`).join(", ")}`);
  }
  if (deletedVideos.length > 0) {
    console.log(`Video ikut dihapus: ${deletedVideos.map((v) => `public${v}`).join(", ")}`);
  }
}

async function promptRequired(rl, label) {
  while (true) {
    const answer = (await rl.question(label)).trim();
    if (answer) return answer;
    console.log("  -> Tidak boleh kosong, silakan isi kembali.");
  }
}

async function promptCategory(rl, defaultCategory = null) {
  console.log("\nPilih kategori kegiatan:");
  CATEGORIES.forEach((cat, idx) => {
    console.log(`  ${idx + 1}. ${cat}`);
  });
  const suffix = defaultCategory ? ` [Enter = ${defaultCategory}]` : "";

  while (true) {
    const ans = (await rl.question(`Pilihan (1-${CATEGORIES.length})${suffix}: `)).trim();
    if (!ans && defaultCategory) return defaultCategory;
    const matched = matchCategory(ans);
    if (matched) return matched;
    console.log(`  -> Pilihan tidak valid. Ketik angka 1 sampai ${CATEGORIES.length}.`);
  }
}

async function promptPhotos(rl, itemId, existingPhotos = []) {
  const result = [...existingPhotos];

  if (existingPhotos.length > 0) {
    console.log(`\nFoto saat ini (${existingPhotos.length}):`);
    existingPhotos.forEach((src, i) => console.log(`  ${i + 1}. ${src}`));
    console.log("Pilihan foto:");
    console.log("  1. Pertahankan foto yang ada");
    console.log("  2. Tambah foto baru ke daftar yang ada");
    console.log("  3. Ganti semua foto dari awal");
    const mode = (await rl.question("Pilihan (1/2/3) [Enter = 1]: ")).trim();
    if (!mode || mode === "1") return result;
    if (mode === "3") result.length = 0;
  } else {
    console.log(
      "\nMasukkan foto kegiatan (bisa lebih dari 1 — drag & drop file satu per satu, tekan Enter kosong jika selesai):"
    );
  }

  let nextNumber = result.length + 1;
  while (true) {
    const raw = await rl.question(`Foto #${nextNumber} (Enter untuk selesai): `);
    const trimmed = raw.trim();
    if (!trimmed) break;

    try {
      const saved = await processPhoto(trimmed, itemId, nextNumber);
      if (saved) {
        result.push(saved);
        console.log(`  -> Foto #${nextNumber} tersimpan: ${saved}`);
        nextNumber += 1;
      }
    } catch (err) {
      console.log(`  -> Gagal memproses foto: ${err.message}`);
    }
  }

  if (result.length === 0) {
    console.log(`  -> Tidak ada foto diinput, memakai foto default: ${DEFAULT_FALLBACK_PHOTO}`);
    result.push(DEFAULT_FALLBACK_PHOTO);
  }

  return result;
}

async function promptVideos(rl, itemId, existingVideos = []) {
  const result = [...existingVideos];

  if (existingVideos.length > 0) {
    console.log(`\nVideo saat ini (${existingVideos.length}):`);
    existingVideos.forEach((src, i) => console.log(`  ${i + 1}. ${src}`));
    console.log("Pilihan video:");
    console.log("  1. Pertahankan video yang ada");
    console.log("  2. Tambah video baru ke daftar yang ada");
    console.log("  3. Ganti / hapus semua video");
    const mode = (await rl.question("Pilihan (1/2/3) [Enter = 1]: ")).trim();
    if (!mode || mode === "1") return result;
    if (mode === "3") result.length = 0;
  } else {
    console.log(
      "\nMasukkan video kegiatan (opsional, format .mp4/.webm/.mov — drag & drop file satu per satu, tekan Enter kosong jika tidak ada):"
    );
  }

  let nextNumber = result.length + 1;
  while (true) {
    const raw = await rl.question(`Video #${nextNumber} (Enter untuk selesai): `);
    const trimmed = raw.trim();
    if (!trimmed) break;

    try {
      const saved = await processVideo(trimmed, itemId, nextNumber);
      if (saved) {
        result.push(saved);
        console.log(`  -> Video #${nextNumber} tersimpan: ${saved}`);
        nextNumber += 1;
      }
    } catch (err) {
      console.log(`  -> Gagal memproses video: ${err.message}`);
    }
  }

  return result;
}

async function promptLink(rl, currentHref = null, currentLabel = null) {
  console.log("\nPilih halaman tujuan tautan:");
  LINK_PRESETS.forEach((preset, idx) => {
    console.log(`  ${idx + 1}. ${preset.href} (${preset.label})`);
  });
  console.log(`  ${LINK_PRESETS.length + 1}. Masukkan link kustom`);

  const defaultHint = currentHref ? ` [Enter = ${currentHref}]` : " [Enter = 1]";
  const choice = (await rl.question(`Pilihan${defaultHint}: `)).trim();

  let href = currentHref || LINK_PRESETS[0].href;
  let suggestedLabel = currentLabel || LINK_PRESETS[0].label;

  if (!choice) {
    // keep default
  } else if (Number(choice) >= 1 && Number(choice) <= LINK_PRESETS.length) {
    const preset = LINK_PRESETS[Number(choice) - 1];
    href = preset.href;
    suggestedLabel = preset.label;
  } else if (choice === String(LINK_PRESETS.length + 1)) {
    href = await promptRequired(rl, "URL / path tujuan (contoh: /prestasi atau https://...): ");
    suggestedLabel = currentLabel || "Lihat selengkapnya";
  } else if (choice.startsWith("/") || choice.startsWith("http")) {
    href = choice;
    suggestedLabel = currentLabel || "Lihat selengkapnya";
  }

  const labelInput = (
    await rl.question(`Teks tombol tautan [Enter = ${suggestedLabel}]: `)
  ).trim();
  const linkLabel = labelInput || suggestedLabel;

  return { href, linkLabel };
}

async function interactiveAdd(rl) {
  const items = await loadItems();

  const category = await promptCategory(rl);
  const today = formatTodayId();
  const dateInput = (
    await rl.question(`Tanggal kegiatan [Enter = ${today}]: `)
  ).trim();
  const date = dateInput || today;

  const title = await promptRequired(rl, "Judul kegiatan: ");
  const summary = await promptRequired(rl, "Ringkasan singkat (2-3 kalimat): ");

  const suggestedId = makeUniqueId(slugify(title), items);
  const customIdInput = (
    await rl.question(`ID unik [Enter = ${suggestedId}]: `)
  ).trim();
  const id = customIdInput
    ? makeUniqueId(slugify(customIdInput), items)
    : suggestedId;

  const photos = await promptPhotos(rl, id);
  const videos = await promptVideos(rl, id);

  const defaultAlt = `Dokumentasi ${title}`;
  const altInput = (
    await rl.question(`Keterangan foto / Alt text [Enter = ${defaultAlt}]: `)
  ).trim();
  const imageAlt = altInput || defaultAlt;

  const { href, linkLabel } = await promptLink(rl);

  const newItem = {
    id,
    category,
    date,
    title,
    summary,
    imageSrc: photos[0],
    images: photos,
    ...(videos.length > 0 ? { videoSrc: videos[0], videos } : {}),
    imageAlt,
    href,
    linkLabel,
  };

  console.log("\nRingkasan kegiatan yang akan disimpan:");
  console.log(JSON.stringify(newItem, null, 2));

  const confirm = (await rl.question("\nSimpan kegiatan ini? (Y/n): "))
    .trim()
    .toLowerCase();
  if (confirm && confirm !== "y" && confirm !== "ya") {
    console.log("Dibatalkan. Data tidak disimpan.");
    return;
  }

  items.unshift(newItem);
  await saveItems(items);
  console.log(`\nKegiatan "${newItem.title}" (${photos.length} foto) berhasil disimpan ke src/data/kegiatan.json!`);
}

async function interactiveEdit(rl) {
  const items = await loadItems();
  if (items.length === 0) {
    console.log("\nBelum ada data kegiatan untuk diedit.");
    return;
  }

  printItems(items);
  const targetId = (await rl.question("\nMasukkan ID kegiatan yang ingin diedit: ")).trim();
  const idx = items.findIndex((m) => m.id === targetId);
  if (idx === -1) {
    console.log(`ID "${targetId}" tidak ditemukan.`);
    return;
  }

  const current = items[idx];
  console.log(`\nMengedit [${current.id}] ${current.title} (tekan Enter untuk mempertahankan nilai lama)`);

  const category = await promptCategory(rl, current.category);
  const date = (await rl.question(`Tanggal [${current.date}]: `)).trim() || current.date;
  const title = (await rl.question(`Judul [${current.title}]: `)).trim() || current.title;
  const summary =
    (await rl.question(`Ringkasan [${current.summary}]: `)).trim() || current.summary;

  const oldPhotos = getItemPhotos(current);
  const newPhotos = await promptPhotos(rl, current.id, oldPhotos);

  const oldVideos = getItemVideos(current);
  const newVideos = await promptVideos(rl, current.id, oldVideos);

  const imageAlt =
    (await rl.question(`Keterangan foto [${current.imageAlt}]: `)).trim() ||
    current.imageAlt;

  const { href, linkLabel } = await promptLink(rl, current.href, current.linkLabel);

  const updated = {
    id: current.id,
    category,
    date,
    title,
    summary,
    imageSrc: newPhotos[0],
    images: newPhotos,
    ...(newVideos.length > 0 ? { videoSrc: newVideos[0], videos: newVideos } : {}),
    imageAlt,
    href,
    linkLabel,
  };

  items[idx] = updated;
  await saveItems(items);

  const removedPhotos = oldPhotos.filter((p) => !newPhotos.includes(p));
  if (removedPhotos.length > 0) {
    await maybeDeleteManagedPhotos(removedPhotos, items);
  }
  const removedVideos = oldVideos.filter((v) => !newVideos.includes(v));
  if (removedVideos.length > 0) {
    await maybeDeleteManagedVideos(removedVideos, items);
  }

  console.log(`\nKegiatan [${updated.id}] berhasil diperbarui!`);
}

async function interactiveRemove(rl) {
  const items = await loadItems();
  if (items.length === 0) {
    console.log("\nBelum ada data kegiatan untuk dihapus.");
    return;
  }

  printItems(items);
  const targetId = (await rl.question("\nMasukkan ID kegiatan yang ingin dihapus: ")).trim();
  const idx = items.findIndex((m) => m.id === targetId);
  if (idx === -1) {
    console.log(`ID "${targetId}" tidak ditemukan.`);
    return;
  }

  const target = items[idx];
  const confirm = (
    await rl.question(`Yakin ingin menghapus "${target.title}"? (y/N): `)
  )
    .trim()
    .toLowerCase();
  if (confirm !== "y" && confirm !== "ya") {
    console.log("Penghapusan dibatalkan.");
    return;
  }

  items.splice(idx, 1);
  await saveItems(items);

  const managedPhotos = getItemPhotos(target).filter((p) =>
    p.startsWith("/images/kegiatan/")
  );
  if (managedPhotos.length > 0) {
    const delPhotos = (
      await rl.question(`Hapus juga ${managedPhotos.length} file foto dari public/images/kegiatan/? (Y/n): `)
    )
      .trim()
      .toLowerCase();
    if (!delPhotos || delPhotos === "y" || delPhotos === "ya") {
      const deleted = await maybeDeleteManagedPhotos(managedPhotos, items);
      if (deleted.length > 0) {
        console.log(`Foto dihapus: ${deleted.map((p) => `public${p}`).join(", ")}`);
      }
    }
  }

  console.log(`\nKegiatan "${target.title}" berhasil dihapus.`);
}

async function runInteractive() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log("==========================================================");
    console.log("   Kelola Data Kabar & Kegiatan Terbaru (Terminal)        ");
    console.log("==========================================================");

    while (true) {
      console.log("\nMenu:");
      console.log("  1. Tambah kegiatan baru (+ 1 atau banyak foto)");
      console.log("  2. Lihat daftar kegiatan saat ini");
      console.log("  3. Edit kegiatan / tambah & ganti foto");
      console.log("  4. Hapus kegiatan");
      console.log("  0. Keluar");

      const choice = (await rl.question("\nPilih menu (0-4): ")).trim();

      if (choice === "1") {
        await interactiveAdd(rl);
      } else if (choice === "2") {
        const items = await loadItems();
        printItems(items);
      } else if (choice === "3") {
        await interactiveEdit(rl);
      } else if (choice === "4") {
        await interactiveRemove(rl);
      } else if (choice === "0") {
        console.log("Selesai.");
        break;
      } else {
        console.log("Pilihan tidak dikenal. Masukkan angka 0 sampai 4.");
      }
    }
  } finally {
    rl.close();
  }
}

async function main() {
  const { command, flags, photos, videos } = parseCliArgs(process.argv);

  if (command === "help") {
    printHelp();
    return;
  }

  if (command === "interactive") {
    await runInteractive();
    return;
  }

  if (command === "list") {
    const items = await loadItems();
    printItems(items, flags.category ? String(flags.category) : null);
    return;
  }

  if (command === "add") {
    await runCliAdd(flags, photos, videos);
    return;
  }

  if (command === "remove") {
    await runCliRemove(flags);
    return;
  }

  throw new Error(
    `Perintah tidak dikenal: "${command}". Jalankan "npm run kegiatan -- --help" untuk bantuan.`
  );
}

main().catch((err) => {
  console.error(`\nError: ${err.message}`);
  process.exitCode = 1;
});
