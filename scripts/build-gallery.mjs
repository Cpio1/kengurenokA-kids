// Читает public/gallery, готовит лёгкие WebP и манифест для сайта.
// Запускается сам перед `npm run dev` и `npm run build`.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/gallery";
const OUT = "public/gallery-optimized";
const MANIFEST = "src/data/gallery.generated.json";
const IMAGES = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEOS = new Set([".mp4", ".webm", ".mov"]);

fs.mkdirSync(SRC, { recursive: true });
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });

const captionsFile = path.join(SRC, "captions.json");
const captions = fs.existsSync(captionsFile)
  ? JSON.parse(fs.readFileSync(captionsFile, "utf8"))
  : {};

const files = fs
  .readdirSync(SRC)
  .filter((f) => !f.startsWith("."))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

// Кадр к видео: файл с тем же именем, например tour.mp4 + tour.jpg
const videoNames = new Set(
  files.filter((f) => VIDEOS.has(path.extname(f).toLowerCase())).map((f) => path.parse(f).name),
);

async function convert(file, id) {
  fs.mkdirSync(OUT, { recursive: true });
  const input = path.join(SRC, file);
  const make = (size, quality, suffix) =>
    sharp(input)
      .rotate()
      .resize({ width: size, height: size, fit: "inside", withoutEnlargement: true })
      .webp({ quality })
      .toFile(path.join(OUT, `${id}-${suffix}.webp`));
  await make(720, 78, "sm");
  const full = await make(1920, 84, "lg");
  return {
    thumb: `/gallery-optimized/${id}-sm.webp`,
    full: `/gallery-optimized/${id}-lg.webp`,
    width: full.width,
    height: full.height,
  };
}

const items = [];
for (const [i, file] of files.entries()) {
  const ext = path.extname(file).toLowerCase();
  const { name } = path.parse(file);
  const caption = captions[file] ?? null;
  try {
    if (VIDEOS.has(ext)) {
      const poster = files.find((f) => path.parse(f).name === name && IMAGES.has(path.extname(f).toLowerCase()));
      const p = poster ? await convert(poster, `v${i}`) : null;
      items.push({
        type: "video",
        full: `/gallery/${encodeURIComponent(file)}`,
        thumb: p?.thumb ?? null,
        width: p?.width ?? 1280,
        height: p?.height ?? 720,
        caption,
      });
    } else if (IMAGES.has(ext) && !videoNames.has(name)) {
      items.push({ type: "image", ...(await convert(file, `p${i}`)), caption });
    } else if (ext === ".heic" || ext === ".heif") {
      console.warn(`[gallery] ${file}: формат HEIC не поддерживается, сохраните фото как JPG`);
    }
  } catch (error) {
    console.warn(`[gallery] ${file} пропущен: ${error.message}`);
  }
}

fs.writeFileSync(MANIFEST, JSON.stringify(items, null, 2) + "\n");
console.log(`[gallery] файлов в галерее: ${items.length}`);
