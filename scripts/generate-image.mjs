#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for CuantoGraba.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `cuantograba-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantograba-images";
const TOKEN = process.env.CG_IMG_TOKEN || "cg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level contemporary living room shelf composition",
  "50mm crisp shallow depth-of-field macro focusing on optical glass camera lens and matte housing",
  "three-quarter architectural exterior angle mounted beneath a clean white concrete eave",
  "45-degree clean technical laboratory tabletop review composition",
  "85mm tight product portrait emphasizing weatherproof aluminum housing and neat conduit",
  "overhead flat-lay precision hardware layout on dark slate ESD workbench",
  "low-angle perspective looking up at a solar security camera mounted on natural cedar siding",
  "side-profile architectural framing beside a modern residential wood front entryway",
  "candid three-quarter sunlit hallway console perspective with soft indoor plant bokeh",
  "wide horizontal editorial scene overlooking a tidy residential courtyard and stone pillar",
];

const LIGHTINGS = [
  "soft diffused morning window daylight across clean matte surfaces",
  "crisp neutral 5000K studio key light with gentle specular lens reflections",
  "warm late-afternoon golden-hour sunlight raking across stone and matte polymer",
  "cool twilight blue-hour architectural ambient illumination with subtle warm porch glow",
  "bright Mediterranean overcast outdoor daylight with soft realistic shadows",
  "directional side-lighting highlighting brushed metal heat-sinks and SATA/microSD contacts",
  "balanced modern home interior lighting with natural north-facing window fill",
];

const SETTINGS = [
  "minimalist light oak Scandinavian living room console beside ceramic decor",
  "modern stucco home exterior facade overlooking a manicured garden path",
  "dark matte graphite technical bench inside a clean electronics testing studio",
  "bright residential foyer wall near a sleek walnut entrance door",
  "sunlit rural terracotta patio beam with subtle olive foliage in soft bokeh",
  "organized residential telecom and NVR rack shelf with neatly routed Ethernet cables",
  "clean white interior nursery bookshelf with soft morning light",
  "contemporary stone porch column next to warm architectural wall sconce",
  "minimalist concrete-top home office desk with tidy backup power unit",
  "covered modern garage pergola with dark anodized steel framing",
];

const PALETTES = [
  "matte arctic white, deep obsidian lens glass, warm light oak, soft sky-blue ambient bounce",
  "anodized charcoal black, brushed steel, cool slate gray, subtle emerald LED hint",
  "satin pearl white, warm limestone beige, dark olive foliage, muted bronze",
  "deep navy slate, matte black polycarbonate, copper gold contacts, clean off-white",
  "brushed silver aluminum, graphite gray, warm cedar wood, natural daylight neutral",
  "obsidian black, matte titanium, crisp studio white, understated cyan reflection",
  "warm travertine stone, satin white housing, charcoal iron, soft twilight blue",
  "dark walnut, matte graphite metal, warm amber porch highlight, clean ivory",
  "cool concrete gray, matte white optical dome, brushed chrome, soft sage accent",
  "clean ceramic white, anodized midnight black, muted brass, soft natural linen",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 200; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 199) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action =
    "authentically staged for high-trust editorial smart home security and storage hardware photography";
  const prompt = `${subject}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 24) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 24, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

function syncImageIntoArticleJson(slug, info, altText) {
  const artPath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(artPath)) return;
  try {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.requiresImage = true;
    art.image = info.imagePath;
    art.imageWidth = info.width;
    art.imageHeight = info.height;
    art.imageAlt = art.imageAlt || altText;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  } catch {
    // ignore if article not yet written
  }
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      const info = {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        skipped: true,
      };
      syncImageIntoArticleJson(item.slug, info, item.title);
      return info;
    }
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist on disk. Refusing API call for ${item.slug}.`
    );
  }

  const spec = buildUniquePromptParts(item, index, usedPrompts);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-cg-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: spec.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug} (${res.status}): ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Failed to compress ${item.slug} below 100 KB (got ${opt.bytes} bytes)`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const entry = {
    slug: spec.slug,
    subject: spec.subject,
    action: spec.action,
    setting: spec.setting,
    lighting: spec.lighting,
    palette: spec.palette,
    angle: spec.angle,
    signature: spec.signature,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = entry;
  else usedPrompts.push(entry);
  saveUsedPrompts(usedPrompts);

  const info = {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    skipped: false,
  };
  syncImageIntoArticleJson(item.slug, info, item.title);
  return info;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (required.length > MAX_TOTAL_IMAGES) {
    console.error(`Plan has ${required.length} requiresImage items > ceiling ${MAX_TOTAL_IMAGES}`);
    process.exit(1);
  }

  const targets =
    args.includes("--all-required") || args.length === 0
      ? required
      : required.filter((p) => args.includes(p.slug));

  const usedPrompts = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const planIdx = required.findIndex((r) => r.slug === item.slug);
    const info = await generateImageForItem(item, planIdx >= 0 ? planIdx : i, usedPrompts);
    console.log(
      `[${info.skipped ? "CACHED" : "CREATED"}] ${info.slug}.webp — ${(info.bytes / 1024).toFixed(1)} KB (${info.width}x${info.height})`
    );
  }
  console.log(`Total WebP images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
}
