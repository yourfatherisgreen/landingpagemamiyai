#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const DATA_FILE = path.join(ROOT_DIR, "src", "data", "prestasi.json");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const PRESTASI_PHOTO_DIR = path.join(PUBLIC_DIR, "images", "prestasi");
const PRESTASI_VIDEO_DIR = path.join(PUBLIC_DIR, "videos", "prestasi");

const DEFAULT_FALLBACK_PHOTO = "/images/kegiatan-bersama-2.jpeg";

const CATEGORIES = [
  "Akademik",
  "Keagamaan & Karakter",
  "Minat & Bakat",
];

const LEVEL_PRESETS = [
  "Tingkat Sekolah",
  "Tingkat Kecamatan",
  "Tingkat Kota Medan",
  "Tingkat Provinsi Sumatera Utara",
  "Tingkat Nasional",
];

const ALLOWED_IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const ALLOWED_VIDEO_EXTS = new Set([".mp4", ".webm", ".mov", ".m4v", ".ogg"]);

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
  const cleanBase = baseSlug || "prestasi";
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

  await fs.mkdir(PRESTASI_PHOTO_DIR, { recursive: true });
  const targetFileName = `${itemId}-${photoNumber}${ext}`;
  const targetPath = path.join(PRESTASI_PHOTO_DIR, targetFileName);

  if (path.resolve(resolvedSource).toLowerCase() !== targetPath.toLowerCase()) {
    await fs.copyFile(resolvedSource, targetPath);
  }

  return `/images/prestasi/${targetFileName}`;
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

  await fs.mkdir(PRESTASI_VIDEO_DIR, { recursive: true });
  const targetFileName = `${itemId}-video-${videoNumber}${ext}`;
  const targetPath = path.join(PRESTASI_VIDEO_DIR, targetFileName);

  if (path.resolve(resolvedSource).toLowerCase() !== targetPath.toLowerCase()) {
    await fs.copyFile(resolvedSource, targetPath);
  }

  return `/videos/prestasi/${targetFileName}`;
}

async function maybeDeleteManagedPhotos(photoList, allRemainingItems) {
  const usedElsewhere = new Set(
    allRemainingItems.flatMap((item) => getItemPhotos(item))
  );
  const deleted = [];

  for (const photoSrc of photoList) {
    if (!photoSrc || !photoSrc.startsWith("/images/prestasi/")) continue;
    if (usedElsewhere.has(photoSrc)) continue;

    const targetPath = path.join(PUBLIC_DIR, photoSrc.slice(1));
    if (await fileExists(targetPath)) {
      await fs.unlink(targetPath);
      deleted.push(photoSrc);
    }
  }

  return deleted;
}

async function maybeDeleteManagedVideos(videoList, allRemainingItems) {
  const usedElsewhere = new Set(
    allRemainingItems.flatMap((item) => getItemVideos(item))
  );
  const deleted = [];

  for (const videoSrc of videoList) {
    if (!videoSrc || !videoSrc.startsWith("/videos/prestasi/")) continue;
    if (usedElsewhere.has(videoSrc)) continue;

    const targetPath = path.join(PUBLIC_DIR, videoSrc.slice(1));
    if (await fileExists(targetPath)) {
      await fs.unlink(targetPath);
      deleted.push(videoSrc);
    }
  }

  return deleted;
}

function matchCategory(raw) {
  const inputStr = String(raw || "").trim();
  const byNumber = Number(inputStr);
  if (
    Number.isInteger(byNumber) &&
    byNumber >= 1 &&
    byNumber <= CATEGORIES.length
  ) {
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

  console.log(`\n=== Daftar Prestasi (${filtered.length}) ===`);
  if (filtered.length === 0) {
    console.log("  (belum ada data)");
    return;
  }

  filtered.forEach((item, idx) => {
    const photos = getItemPhotos(item);
    const videos = getItemVideos(item);
    const videoInfo =
      videos.length > 0
        ? ` | Video: ${videos.length} (${videos.join(", ")})`
        : "";
    console.log(
      `  ${idx + 1}. [${item.id}] ${item.title}\n` +
        `     Kategori: ${item.category} | Tingkat: ${item.level} | Tahun: ${item.year}\n` +
        `     Foto: ${photos.length} (${photos.join(", ")})${videoInfo}`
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
Kelola Data Prestasi & Jejak Siswa (SMAS Mamiyai Al Ittihadiyah)

Mode Interaktif (disarankan):
  npm run prestasi

Mode Perintah Langsung (CLI):
  npm run prestasi -- list [--category "<Kategori>"]

  npm run prestasi -- add \\
    --category "<Kategori>" \\
    --title "<Judul Prestasi>" \\
    --level "<Tingkat, misal: Tingkat Kota Medan>" \\
    --year "<Tahun, misal: 2027>" \\
    --description "<Deskripsi 1-2 kalimat>" \\
    [--photo "<foto-1.jpg>" --photo "<foto-2.jpg>"] \\
    [--photos "<foto-1.jpg>,<foto-2.jpg>"] \\
    [--video "<video-1.mp4>" --video "<video-2.mp4>"] \\
    [--videos "<video-1.mp4>,<video-2.mp4>"] \\
    [--alt "<Keterangan media>"] \\
    [--id "<slug-unik>"]

  npm run prestasi -- remove --id "<id>" [--delete-media]

Kategori yang tersedia:
  ${CATEGORIES.map((c, i) => `${i + 1}. ${c}`).join("\n  ")}

Catatan Media:
  - Foto disalin otomatis ke public/images/prestasi/ (.jpg, .jpeg, .png, .webp, .avif).
  - Video disalin otomatis ke public/videos/prestasi/ (.mp4, .webm, .mov, .m4v, .ogg).
  - Di mode interaktif, Anda bisa langsung drag & drop file foto/video ke terminal.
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

  const description = String(flags.description || "").trim();
  if (!description) throw new Error("--description wajib diisi.");

  const level = flags.level ? String(flags.level).trim() : "Tingkat Sekolah";
  const year = flags.year
    ? String(flags.year).trim()
    : String(new Date().getFullYear());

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

  const imageAlt = flags.alt
    ? String(flags.alt).trim()
    : `Dokumentasi ${title}`;

  const newItem = {
    id,
    category,
    title,
    level,
    year,
    description,
    imageSrc: savedPhotos[0],
    images: savedPhotos,
    ...(savedVideos.length > 0
      ? { videoSrc: savedVideos[0], videos: savedVideos }
      : {}),
    imageAlt,
  };

  items.unshift(newItem);
  await saveItems(items);

  console.log("\nBerhasil menambahkan prestasi baru (posisi paling atas):");
  console.log(JSON.stringify(newItem, null, 2));
}

async function runCliRemove(flags) {
  const id = String(flags.id || "").trim();
  if (!id) throw new Error("--id wajib diisi untuk menghapus prestasi.");

  const items = await loadItems();
  const idx = items.findIndex((m) => m.id === id);
  if (idx === -1) {
    throw new Error(`Prestasi dengan id "${id}" tidak ditemukan.`);
  }

  const [removed] = items.splice(idx, 1);
  await saveItems(items);

  let deletedPhotos = [];
  let deletedVideos = [];
  if (flags["delete-media"] || flags["delete-photos"] || flags["delete-photo"]) {
    deletedPhotos = await maybeDeleteManagedPhotos(
      getItemPhotos(removed),
      items
    );
    deletedVideos = await maybeDeleteManagedVideos(
      getItemVideos(removed),
      items
    );
  }

  console.log(`\nBerhasil menghapus: [${removed.id}] ${removed.title}`);
  if (deletedPhotos.length > 0) {
    console.log(
      `Foto ikut dihapus: ${deletedPhotos.map((p) => `public${p}`).join(", ")}`
    );
  }
  if (deletedVideos.length > 0) {
    console.log(
      `Video ikut dihapus: ${deletedVideos.map((v) => `public${v}`).join(", ")}`
    );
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
  console.log("\nPilih kategori prestasi:");
  CATEGORIES.forEach((cat, idx) => {
    console.log(`  ${idx + 1}. ${cat}`);
  });
  const suffix = defaultCategory ? ` [Enter = ${defaultCategory}]` : "";

  while (true) {
    const ans = (
      await rl.question(`Pilihan (1-${CATEGORIES.length})${suffix}: `)
    ).trim();
    if (!ans && defaultCategory) return defaultCategory;
    const matched = matchCategory(ans);
    if (matched) return matched;
    console.log(
      `  -> Pilihan tidak valid. Ketik angka 1 sampai ${CATEGORIES.length}.`
    );
  }
}

async function promptLevel(rl, currentLevel = null) {
  console.log("\nPilih tingkat prestasi:");
  LEVEL_PRESETS.forEach((lvl, idx) => {
    console.log(`  ${idx + 1}. ${lvl}`);
  });
  console.log(`  ${LEVEL_PRESETS.length + 1}. Ketik tingkat kustom`);

  const defaultHint = currentLevel
    ? ` [Enter = ${currentLevel}]`
    : ` [Enter = ${LEVEL_PRESETS[0]}]`;
  const choice = (await rl.question(`Pilihan${defaultHint}: `)).trim();

  if (!choice) return currentLevel || LEVEL_PRESETS[0];
  const asNum = Number(choice);
  if (Number.isInteger(asNum) && asNum >= 1 && asNum <= LEVEL_PRESETS.length) {
    return LEVEL_PRESETS[asNum - 1];
  }
  if (choice === String(LEVEL_PRESETS.length + 1)) {
    return promptRequired(rl, "Masukkan tingkat prestasi: ");
  }
  return choice;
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
      "\nMasukkan foto prestasi (bisa lebih dari 1, juga dipakai sebagai poster video — drag & drop file satu per satu, tekan Enter kosong jika selesai):"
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
    console.log(
      `  -> Tidak ada foto diinput, memakai foto default: ${DEFAULT_FALLBACK_PHOTO}`
    );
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
      "\nMasukkan video prestasi (opsional, format .mp4/.webm/.mov — drag & drop file satu per satu, tekan Enter kosong jika tidak ada):"
    );
  }

  let nextNumber = result.length + 1;
  while (true) {
    const raw = await rl.question(
      `Video #${nextNumber} (Enter untuk selesai): `
    );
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

async function interactiveAdd(rl) {
  const items = await loadItems();

  const category = await promptCategory(rl);
  const title = await promptRequired(rl, "Judul prestasi: ");
  const level = await promptLevel(rl);

  const currentYear = String(new Date().getFullYear());
  const year =
    (await rl.question(`Tahun / Tahun Ajaran [Enter = ${currentYear}]: `)).trim() ||
    currentYear;

  const description = await promptRequired(
    rl,
    "Deskripsi singkat (1-2 kalimat): "
  );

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

  const newItem = {
    id,
    category,
    title,
    level,
    year,
    description,
    imageSrc: photos[0],
    images: photos,
    ...(videos.length > 0 ? { videoSrc: videos[0], videos } : {}),
    imageAlt,
  };

  console.log("\nRingkasan prestasi yang akan disimpan:");
  console.log(JSON.stringify(newItem, null, 2));

  const confirm = (await rl.question("\nSimpan prestasi ini? (Y/n): "))
    .trim()
    .toLowerCase();
  if (confirm && confirm !== "y" && confirm !== "ya") {
    console.log("Dibatalkan. Data tidak disimpan.");
    return;
  }

  items.unshift(newItem);
  await saveItems(items);
  console.log(
    `\nPrestasi "${newItem.title}" (${photos.length} foto, ${videos.length} video) berhasil disimpan ke src/data/prestasi.json!`
  );
}

async function interactiveEdit(rl) {
  const items = await loadItems();
  if (items.length === 0) {
    console.log("\nBelum ada data prestasi untuk diedit.");
    return;
  }

  printItems(items);
  const targetId = (
    await rl.question("\nMasukkan ID prestasi yang ingin diedit: ")
  ).trim();
  const idx = items.findIndex((m) => m.id === targetId);
  if (idx === -1) {
    console.log(`ID "${targetId}" tidak ditemukan.`);
    return;
  }

  const current = items[idx];
  console.log(
    `\nMengedit [${current.id}] ${current.title} (tekan Enter untuk mempertahankan nilai lama)`
  );

  const category = await promptCategory(rl, current.category);
  const title =
    (await rl.question(`Judul [${current.title}]: `)).trim() || current.title;
  const level = await promptLevel(rl, current.level);
  const year =
    (await rl.question(`Tahun [${current.year}]: `)).trim() || current.year;
  const description =
    (await rl.question(`Deskripsi [${current.description}]: `)).trim() ||
    current.description;

  const oldPhotos = getItemPhotos(current);
  const newPhotos = await promptPhotos(rl, current.id, oldPhotos);

  const oldVideos = getItemVideos(current);
  const newVideos = await promptVideos(rl, current.id, oldVideos);

  const imageAlt =
    (await rl.question(`Keterangan foto [${current.imageAlt}]: `)).trim() ||
    current.imageAlt;

  const updated = {
    id: current.id,
    category,
    title,
    level,
    year,
    description,
    imageSrc: newPhotos[0],
    images: newPhotos,
    ...(newVideos.length > 0
      ? { videoSrc: newVideos[0], videos: newVideos }
      : {}),
    imageAlt,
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

  console.log(`\nPrestasi [${updated.id}] berhasil diperbarui!`);
}

async function interactiveRemove(rl) {
  const items = await loadItems();
  if (items.length === 0) {
    console.log("\nBelum ada data prestasi untuk dihapus.");
    return;
  }

  printItems(items);
  const targetId = (
    await rl.question("\nMasukkan ID prestasi yang ingin dihapus: ")
  ).trim();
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
    p.startsWith("/images/prestasi/")
  );
  const managedVideos = getItemVideos(target).filter((v) =>
    v.startsWith("/videos/prestasi/")
  );

  if (managedPhotos.length > 0 || managedVideos.length > 0) {
    const delMedia = (
      await rl.question(
        `Hapus juga ${managedPhotos.length} foto dan ${managedVideos.length} video dari folder public? (Y/n): `
      )
    )
      .trim()
      .toLowerCase();
    if (!delMedia || delMedia === "y" || delMedia === "ya") {
      const deletedPhotos = await maybeDeleteManagedPhotos(
        managedPhotos,
        items
      );
      const deletedVideos = await maybeDeleteManagedVideos(
        managedVideos,
        items
      );
      if (deletedPhotos.length > 0) {
        console.log(
          `Foto dihapus: ${deletedPhotos.map((p) => `public${p}`).join(", ")}`
        );
      }
      if (deletedVideos.length > 0) {
        console.log(
          `Video dihapus: ${deletedVideos.map((v) => `public${v}`).join(", ")}`
        );
      }
    }
  }

  console.log(`\nPrestasi "${target.title}" berhasil dihapus.`);
}

async function runInteractive() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log("==========================================================");
    console.log("   Kelola Data Prestasi & Jejak Siswa (Terminal)          ");
    console.log("==========================================================");

    while (true) {
      console.log("\nMenu:");
      console.log("  1. Tambah prestasi baru (+ foto &/atau video)");
      console.log("  2. Lihat daftar prestasi saat ini");
      console.log("  3. Edit prestasi / tambah & ganti foto & video");
      console.log("  4. Hapus prestasi");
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
    `Perintah tidak dikenal: "${command}". Jalankan "npm run prestasi -- --help" untuk bantuan.`
  );
}

main().catch((err) => {
  console.error(`\nError: ${err.message}`);
  process.exitCode = 1;
});
