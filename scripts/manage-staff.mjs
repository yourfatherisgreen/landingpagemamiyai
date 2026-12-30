#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const DATA_FILE = path.join(ROOT_DIR, "src", "data", "staff-members.json");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const STAFF_PHOTO_DIR = path.join(PUBLIC_DIR, "images", "staff");

const ALLOWED_GROUPS = {
  pimpinan: "Pimpinan Sekolah",
  guru: "Dewan Guru",
  tu: "Staf Tata Usaha",
};

const ALLOWED_IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const TITLE_PREFIXES = new Set([
  "h",
  "hj",
  "dr",
  "drs",
  "dra",
  "ir",
  "prof",
  "ust",
  "ustadz",
  "ustadzah",
  "kh",
  "bapak",
  "ibu",
]);

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function makeUniqueId(baseSlug, members, ignoreId = null) {
  const cleanBase = baseSlug || "staff";
  const existing = new Set(
    members.filter((m) => m.id !== ignoreId).map((m) => m.id)
  );
  if (!existing.has(cleanBase)) return cleanBase;
  let counter = 2;
  while (existing.has(`${cleanBase}-${counter}`)) {
    counter += 1;
  }
  return `${cleanBase}-${counter}`;
}

function generateInitials(name) {
  const withoutDegree = name.split(",")[0].trim();
  const words = withoutDegree
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z]/g, ""))
    .filter(Boolean);

  const coreWords = words.filter(
    (w) => !TITLE_PREFIXES.has(w.toLowerCase())
  );
  const source = coreWords.length > 0 ? coreWords : words;

  if (source.length === 0) return "ST";
  if (source.length === 1) return source[0].slice(0, 2).toUpperCase();
  return (source[0][0] + source[1][0]).toUpperCase();
}

function cleanUserPath(rawPath) {
  if (!rawPath) return "";
  let cleaned = rawPath.trim();
  // PowerShell drag-and-drop sometimes prepends "& "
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

async function loadMembers() {
  const raw = await fs.readFile(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error(`Format ${DATA_FILE} tidak valid (harus berupa array).`);
  }
  return parsed;
}

async function saveMembers(members) {
  const json = `${JSON.stringify(members, null, 2)}\n`;
  await fs.writeFile(DATA_FILE, json, "utf8");
}

async function processPhoto(photoInput, memberId) {
  const cleaned = cleanUserPath(photoInput);
  if (!cleaned) return undefined;

  // Already a public web path like /images/staff/foo.jpg or /images/kepsek.JPG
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

  await fs.mkdir(STAFF_PHOTO_DIR, { recursive: true });
  const targetFileName = `${memberId}${ext}`;
  const targetPath = path.join(STAFF_PHOTO_DIR, targetFileName);

  if (path.resolve(resolvedSource).toLowerCase() !== targetPath.toLowerCase()) {
    await fs.copyFile(resolvedSource, targetPath);
  }

  return `/images/staff/${targetFileName}`;
}

async function maybeDeleteManagedPhoto(photoSrc, members) {
  if (!photoSrc || !photoSrc.startsWith("/images/staff/")) return false;
  const stillUsed = members.some((m) => m.photoSrc === photoSrc);
  if (stillUsed) return false;

  const targetPath = path.join(PUBLIC_DIR, photoSrc.slice(1));
  if (await fileExists(targetPath)) {
    await fs.unlink(targetPath);
    return true;
  }
  return false;
}

function printMembers(members, filterGroup = null) {
  const groups = filterGroup ? [filterGroup] : Object.keys(ALLOWED_GROUPS);
  let totalShown = 0;

  for (const group of groups) {
    const list = members.filter((m) => m.group === group);
    console.log(`\n=== ${ALLOWED_GROUPS[group]} (${list.length}) ===`);
    if (list.length === 0) {
      console.log("  (belum ada data)");
      continue;
    }
    list.forEach((m, idx) => {
      totalShown += 1;
      const photoInfo = m.photoSrc ? `foto: ${m.photoSrc}` : "tanpa foto";
      console.log(`  ${idx + 1}. [${m.id}] ${m.name} — ${m.role} (${photoInfo})`);
      if (m.focus) {
        console.log(`     Fokus: ${m.focus}`);
      }
    });
  }

  console.log(`\nTotal ditampilkan: ${totalShown} data.`);
}

function parseCliArgs(argv) {
  const args = argv.slice(2);
  if (args.length === 0) {
    return { command: "interactive", flags: {} };
  }

  if (args[0] === "-h" || args[0] === "--help" || args[0] === "help") {
    return { command: "help", flags: {} };
  }

  const command = args[0];
  const flags = {};

  for (let i = 1; i < args.length; i += 1) {
    const token = args[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = args[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i += 1;
      }
    }
  }

  return { command, flags };
}

function printHelp() {
  console.log(`
Kelola Data Pimpinan, Dewan Guru & Staf TU (SMAS Mamiyai Al Ittihadiyah)

Mode Interaktif (disarankan):
  npm run staff

Mode Perintah Langsung (CLI):
  npm run staff -- list [--group pimpinan|guru|tu]

  npm run staff -- add \\
    --group <pimpinan|guru|tu> \\
    --name "<Nama Lengkap>" \\
    --role "<Jabatan / Mapel>" \\
    [--focus "<Deskripsi singkat>"] \\
    [--initials "<XX>"] \\
    [--id "<slug-unik>"] \\
    [--photo "<path/ke/foto.jpg>"]

  npm run staff -- remove --id "<id>" [--delete-photo]

Catatan Foto:
  - Format yang didukung: .jpg, .jpeg, .png, .webp, .avif
  - Foto lokal akan otomatis disalin ke: public/images/staff/<id><ext>
  - Di mode interaktif, Anda bisa langsung drag & drop file foto ke terminal.
`);
}

async function runCliAdd(flags) {
  const group = String(flags.group || "").trim().toLowerCase();
  if (!ALLOWED_GROUPS[group]) {
    throw new Error(
      `--group wajib diisi dengan salah satu: ${Object.keys(ALLOWED_GROUPS).join(", ")}`
    );
  }

  const name = String(flags.name || "").trim();
  if (!name) throw new Error("--name wajib diisi.");

  const role = String(flags.role || "").trim();
  if (!role) throw new Error("--role wajib diisi.");

  const focus = flags.focus ? String(flags.focus).trim() : "";
  const members = await loadMembers();

  const rawId = flags.id ? slugify(String(flags.id)) : slugify(name);
  const id = makeUniqueId(rawId, members);
  const initials = flags.initials
    ? String(flags.initials).trim().toUpperCase().slice(0, 3)
    : generateInitials(name);

  let photoSrc;
  if (flags.photo) {
    photoSrc = await processPhoto(String(flags.photo), id);
  }

  const newMember = {
    id,
    name,
    role,
    ...(focus ? { focus } : {}),
    initials,
    ...(photoSrc ? { photoSrc } : {}),
    group,
  };

  members.push(newMember);
  await saveMembers(members);

  console.log("\nBerhasil menambahkan data baru:");
  console.log(JSON.stringify(newMember, null, 2));
}

async function runCliRemove(flags) {
  const id = String(flags.id || "").trim();
  if (!id) throw new Error("--id wajib diisi untuk menghapus data.");

  const members = await loadMembers();
  const idx = members.findIndex((m) => m.id === id);
  if (idx === -1) {
    throw new Error(`Data dengan id "${id}" tidak ditemukan.`);
  }

  const [removed] = members.splice(idx, 1);
  await saveMembers(members);

  let photoDeleted = false;
  if (flags["delete-photo"] && removed.photoSrc) {
    photoDeleted = await maybeDeleteManagedPhoto(removed.photoSrc, members);
  }

  console.log(`\nBerhasil menghapus: [${removed.id}] ${removed.name}`);
  if (photoDeleted) {
    console.log(`File foto ikut dihapus: public${removed.photoSrc}`);
  }
}

async function promptRequired(rl, label) {
  while (true) {
    const answer = (await rl.question(label)).trim();
    if (answer) return answer;
    console.log("  -> Tidak boleh kosong, silakan isi kembali.");
  }
}

async function promptGroup(rl, defaultGroup = null) {
  console.log("\nPilih kategori:");
  console.log("  1. Pimpinan Sekolah (pimpinan)");
  console.log("  2. Dewan Guru (guru)");
  console.log("  3. Staf Tata Usaha (tu)");
  const suffix = defaultGroup ? ` [Enter = ${defaultGroup}]` : "";

  while (true) {
    const ans = (await rl.question(`Pilihan (1/2/3)${suffix}: `))
      .trim()
      .toLowerCase();
    if (!ans && defaultGroup) return defaultGroup;
    if (ans === "1" || ans === "pimpinan") return "pimpinan";
    if (ans === "2" || ans === "guru") return "guru";
    if (ans === "3" || ans === "tu") return "tu";
    console.log("  -> Pilihan tidak valid. Ketik 1, 2, atau 3.");
  }
}

async function promptPhoto(rl, memberId, currentPhoto = null) {
  if (currentPhoto) {
    console.log(`Foto saat ini: ${currentPhoto}`);
    console.log(
      "  (Tekan Enter untuk tetap pakai foto ini, ketik '-' untuk hapus foto, atau drag & drop file baru)"
    );
  } else {
    console.log(
      "Path foto (opsional — bisa drag & drop file gambar ke terminal, atau tekan Enter untuk lewati):"
    );
  }

  while (true) {
    const raw = await rl.question("Foto: ");
    const trimmed = raw.trim();

    if (!trimmed) {
      return currentPhoto ?? undefined;
    }
    if (currentPhoto && trimmed === "-") {
      return undefined;
    }

    try {
      const photoSrc = await processPhoto(trimmed, memberId);
      console.log(`  -> Foto siap digunakan: ${photoSrc}`);
      return photoSrc;
    } catch (err) {
      console.log(`  -> Gagal memproses foto: ${err.message}`);
      console.log("  -> Coba lagi atau tekan Enter untuk lewati.");
    }
  }
}

async function interactiveAdd(rl) {
  const members = await loadMembers();

  const group = await promptGroup(rl);
  const name = await promptRequired(rl, "Nama lengkap (contoh: Ahmad Fauzi, S.Pd): ");
  const role = await promptRequired(
    rl,
    "Jabatan / Mapel (contoh: Guru Matematika / Staf TU): "
  );
  const focus = (
    await rl.question("Fokus / deskripsi singkat (opsional, Enter untuk lewati): ")
  ).trim();

  const suggestedId = makeUniqueId(slugify(name), members);
  const customIdInput = (
    await rl.question(`ID unik [Enter = ${suggestedId}]: `)
  ).trim();
  const id = customIdInput
    ? makeUniqueId(slugify(customIdInput), members)
    : suggestedId;

  const suggestedInitials = generateInitials(name);
  const initialsInput = (
    await rl.question(`Inisial [Enter = ${suggestedInitials}]: `)
  ).trim();
  const initials = (initialsInput || suggestedInitials).toUpperCase().slice(0, 3);

  const photoSrc = await promptPhoto(rl, id);

  const newMember = {
    id,
    name,
    role,
    ...(focus ? { focus } : {}),
    initials,
    ...(photoSrc ? { photoSrc } : {}),
    group,
  };

  console.log("\nRingkasan data yang akan disimpan:");
  console.log(JSON.stringify(newMember, null, 2));

  const confirm = (await rl.question("\nSimpan data ini? (Y/n): "))
    .trim()
    .toLowerCase();
  if (confirm && confirm !== "y" && confirm !== "ya") {
    console.log("Dibatalkan. Data tidak disimpan.");
    return;
  }

  members.push(newMember);
  await saveMembers(members);
  console.log(`\nData "${newMember.name}" berhasil disimpan ke src/data/staff-members.json!`);
}

async function interactiveEdit(rl) {
  const members = await loadMembers();
  if (members.length === 0) {
    console.log("\nBelum ada data untuk diedit.");
    return;
  }

  printMembers(members);
  const targetId = (await rl.question("\nMasukkan ID data yang ingin diedit: ")).trim();
  const idx = members.findIndex((m) => m.id === targetId);
  if (idx === -1) {
    console.log(`ID "${targetId}" tidak ditemukan.`);
    return;
  }

  const current = members[idx];
  console.log(`\nMengedit [${current.id}] ${current.name} (tekan Enter untuk mempertahankan nilai lama)`);

  const group = await promptGroup(rl, current.group);
  const name = (await rl.question(`Nama [${current.name}]: `)).trim() || current.name;
  const role = (await rl.question(`Jabatan [${current.role}]: `)).trim() || current.role;

  const focusInput = (
    await rl.question(
      `Fokus [${current.focus || "-"}] (ketik '-' untuk mengosongkan): `
    )
  ).trim();
  const focus =
    focusInput === "-"
      ? ""
      : focusInput || current.focus || "";

  const initialsInput = (
    await rl.question(`Inisial [${current.initials}]: `)
  ).trim();
  const initials = (initialsInput || current.initials).toUpperCase().slice(0, 3);

  const oldPhoto = current.photoSrc;
  const photoSrc = await promptPhoto(rl, current.id, oldPhoto);

  const updated = {
    id: current.id,
    name,
    role,
    ...(focus ? { focus } : {}),
    initials,
    ...(photoSrc ? { photoSrc } : {}),
    group,
  };

  members[idx] = updated;
  await saveMembers(members);

  if (oldPhoto && oldPhoto !== photoSrc) {
    await maybeDeleteManagedPhoto(oldPhoto, members);
  }

  console.log(`\nData [${updated.id}] berhasil diperbarui!`);
}

async function interactiveRemove(rl) {
  const members = await loadMembers();
  if (members.length === 0) {
    console.log("\nBelum ada data untuk dihapus.");
    return;
  }

  printMembers(members);
  const targetId = (await rl.question("\nMasukkan ID data yang ingin dihapus: ")).trim();
  const idx = members.findIndex((m) => m.id === targetId);
  if (idx === -1) {
    console.log(`ID "${targetId}" tidak ditemukan.`);
    return;
  }

  const target = members[idx];
  const confirm = (
    await rl.question(`Yakin ingin menghapus "${target.name}" (${target.role})? (y/N): `)
  )
    .trim()
    .toLowerCase();
  if (confirm !== "y" && confirm !== "ya") {
    console.log("Penghapusan dibatalkan.");
    return;
  }

  members.splice(idx, 1);
  await saveMembers(members);

  if (target.photoSrc && target.photoSrc.startsWith("/images/staff/")) {
    const delPhoto = (
      await rl.question(`Hapus juga file foto public${target.photoSrc}? (Y/n): `)
    )
      .trim()
      .toLowerCase();
    if (!delPhoto || delPhoto === "y" || delPhoto === "ya") {
      const deleted = await maybeDeleteManagedPhoto(target.photoSrc, members);
      if (deleted) {
        console.log(`File foto dihapus: public${target.photoSrc}`);
      }
    }
  }

  console.log(`\nData "${target.name}" berhasil dihapus.`);
}

async function runInteractive() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log("==========================================================");
    console.log("  Kelola Data Pimpinan, Dewan Guru & Staf TU (Terminal)   ");
    console.log("==========================================================");

    while (true) {
      console.log("\nMenu:");
      console.log("  1. Tambah data baru (+ foto)");
      console.log("  2. Lihat daftar data saat ini");
      console.log("  3. Edit data / ganti foto");
      console.log("  4. Hapus data");
      console.log("  0. Keluar");

      const choice = (await rl.question("\nPilih menu (0-4): ")).trim();

      if (choice === "1") {
        await interactiveAdd(rl);
      } else if (choice === "2") {
        const members = await loadMembers();
        printMembers(members);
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
  const { command, flags } = parseCliArgs(process.argv);

  if (command === "help") {
    printHelp();
    return;
  }

  if (command === "interactive") {
    await runInteractive();
    return;
  }

  if (command === "list") {
    const group = flags.group ? String(flags.group).toLowerCase() : null;
    if (group && !ALLOWED_GROUPS[group]) {
      throw new Error(
        `Group tidak valid: "${group}". Gunakan: ${Object.keys(ALLOWED_GROUPS).join(", ")}`
      );
    }
    const members = await loadMembers();
    printMembers(members, group);
    return;
  }

  if (command === "add") {
    await runCliAdd(flags);
    return;
  }

  if (command === "remove") {
    await runCliRemove(flags);
    return;
  }

  throw new Error(
    `Perintah tidak dikenal: "${command}". Jalankan "npm run staff -- --help" untuk bantuan.`
  );
}

main().catch((err) => {
  console.error(`\nError: ${err.message}`);
  process.exitCode = 1;
});
