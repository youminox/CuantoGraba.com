#!/usr/bin/env node
/**
 * Article Quality Gate, Word Counter, Progressive Link Checker & Index Rebuilder
 * Usage:
 *   node scripts/validate-articles.mjs [--mark-completed] [slug1 slug2 ...]
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

const BANNED_PHRASES = [
  "en el mundo actual",
  "en la era digital actual",
  "sumérgete en",
  "ya seas un experto o un principiante",
  "en conclusión",
  "es crucial destacar que",
];

function stripHtml(str) {
  return String(str || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function countArticleWords(art) {
  const chunks = [art.title, art.metaDescription, art.directAnswer];
  if (art.comparisonTable) {
    chunks.push(art.comparisonTable.caption || "");
    chunks.push(...(art.comparisonTable.headers || []));
    for (const r of art.comparisonTable.rows || []) chunks.push(...r);
  }
  for (const p of art.products || []) {
    chunks.push(p.name, p.bestFor, p.analysis);
    chunks.push(...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of art.sections || []) {
    chunks.push(s.heading);
    chunks.push(...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) chunks.push(s.callout.label, s.callout.text);
    if (s.table) {
      chunks.push(s.table.caption || "", ...(s.table.headers || []));
      for (const r of s.table.rows || []) chunks.push(...r);
    }
  }
  if (art.buyersGuide) {
    chunks.push(art.buyersGuide.heading, ...(art.buyersGuide.paragraphs || []));
  }
  for (const f of art.faqs || []) {
    chunks.push(f.question, f.answer);
  }
  const full = stripHtml(chunks.join(" "));
  return full ? full.split(/\s+/).filter(Boolean).length : 0;
}

function extractInternalLinks(art) {
  const htmlParts = [art.directAnswer || ""];
  for (const p of art.products || []) htmlParts.push(p.analysis || "");
  for (const s of art.sections || []) {
    htmlParts.push(...(s.paragraphs || []), ...(s.bullets || []));
  }
  if (art.buyersGuide) htmlParts.push(...(art.buyersGuide.paragraphs || []));
  const combined = htmlParts.join(" ");
  const links = [];
  const re = /href="\/([a-z0-9-]+)\/"/gi;
  let m;
  while ((m = re.exec(combined)) !== null) {
    links.push(m[1]);
  }
  return links;
}

const args = process.argv.slice(2);
const markCompleted = args.includes("--mark-completed");
const filterSlugs = new Set(args.filter((a) => !a.startsWith("--")));

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planBySlug = new Map(plan.map((p) => [p.slug, p]));
const validStaticRoutes = new Set([
  "calculadora",
  "guias",
  "buscador",
  "sobre-nosotros",
  "aviso-de-afiliados",
  "politica-de-privacidad",
  "terminos-y-condiciones",
  "aviso-legal",
  "carlos-eden-lingan-borja",
]);

if (!fs.existsSync(ARTICLES_DIR)) {
  console.error("No articles directory yet.");
  process.exit(1);
}

const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const failures = [];
const indexEntries = [];
let validatedCount = 0;

for (const file of files) {
  const slug = file.replace(/\.json$/, "");
  const fp = path.join(ARTICLES_DIR, file);
  let art;
  try {
    art = JSON.parse(fs.readFileSync(fp, "utf8"));
  } catch (e) {
    failures.push(`${slug}: Invalid JSON (${e.message})`);
    continue;
  }

  const planItem = planBySlug.get(slug);
  const words = countArticleWords(art);
  art.wordCount = words;
  art.readTime = `${Math.max(4, Math.ceil(words / 205))} min de lectura`;

  // Sync plan authoritative metadata
  if (planItem) {
    art.seoStatus = planItem.seoStatus;
    art.releaseAt = planItem.releaseAt;
    art.publishedAt = planItem.releaseAt;
    art.updatedAt = planItem.releaseAt;
    art.cluster = planItem.cluster;
    art.type = planItem.type;
    art.transactionalSubtype = planItem.transactionalSubtype;
    art.requiresImage = planItem.requiresImage;
  }

  // Persist normalized wordCount/readTime/dates
  fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");

  const shouldCheck = filterSlugs.size === 0 || filterSlugs.has(slug);
  if (shouldCheck) {
    validatedCount++;
    const minW = art.type === "transactional" ? 1100 : 850;
    const itemErrors = [];

    if (words < minW) {
      itemErrors.push(`wordCount ${words} < strict min ${minW}`);
    }
    if (!art.title || !art.metaDescription || !art.directAnswer) {
      itemErrors.push("missing title/metaDescription/directAnswer");
    }
    if (!Array.isArray(art.sections) || art.sections.length < 3) {
      itemErrors.push("fewer than 3 editorial sections");
    }
    if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
      itemErrors.push("fewer than 3 FAQs");
    }
    if (art.type === "transactional") {
      if (!Array.isArray(art.products) || art.products.length < 2) {
        itemErrors.push("transactional missing >= 2 real Amazon products");
      }
      if (!art.comparisonTable || !art.comparisonTable.rows || art.comparisonTable.rows.length < 2) {
        itemErrors.push("transactional missing comparisonTable");
      }
    }

    const plainText = stripHtml(
      [art.directAnswer, ...(art.sections || []).flatMap((s) => s.paragraphs || [])].join(" ")
    ).toLowerCase();
    for (const phrase of BANNED_PHRASES) {
      if (plainText.includes(phrase)) {
        itemErrors.push(`contains banned AI phrase "${phrase}"`);
      }
    }

    // Progressive interlinking check
    for (const targetSlug of extractInternalLinks(art)) {
      if (validStaticRoutes.has(targetSlug)) continue;
      const targetPlan = planBySlug.get(targetSlug);
      if (!targetPlan) {
        itemErrors.push(`broken internal link /${targetSlug}/`);
      } else if (planItem && targetPlan.releaseAt > planItem.releaseAt) {
        itemErrors.push(
          `forward link to future vault /${targetSlug}/ (${targetPlan.releaseAt} > ${planItem.releaseAt})`
        );
      }
    }

    // Image rule check
    if (art.requiresImage) {
      if (art.type !== "transactional") {
        itemErrors.push("informational cannot require image");
      } else if (art.image) {
        const imgAbs = path.join(PUBLIC_DIR, art.image.replace(/^\/+/, ""));
        if (!fs.existsSync(imgAbs)) {
          itemErrors.push(`missing image file ${art.image}`);
        } else {
          const sz = fs.statSync(imgAbs).size;
          if (sz >= MAX_IMAGE_BYTES) itemErrors.push(`image >= 100 KB (${sz} bytes)`);
        }
      }
    } else if (art.image) {
      itemErrors.push("non-image article must have image: null");
    }

    if (itemErrors.length > 0) {
      failures.push(`${slug} (${words}w): ${itemErrors.join("; ")}`);
    } else if (markCompleted && planItem) {
      planItem.status = "completed";
    }
  }

  indexEntries.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype || null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword || planItem?.primaryKeyword || art.title,
    wordCount: art.wordCount,
    requiresImage: Boolean(art.requiresImage && art.image),
    image: art.requiresImage ? art.image || null : null,
    imageWidth: art.requiresImage && art.image ? art.imageWidth || 840 : null,
    imageHeight: art.requiresImage && art.image ? art.imageHeight || 560 : null,
    imageAlt: art.requiresImage && art.image ? art.imageAlt || art.title : null,
    readTime: art.readTime,
    seoStatus: art.seoStatus,
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt,
    updatedAt: art.updatedAt,
  });
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");

if (markCompleted) {
  const lines = plan.map((item) => JSON.stringify(item));
  fs.writeFileSync(PLAN_PATH, `[\n${lines.join(",\n")}\n]\n`, "utf8");
}

if (failures.length > 0) {
  console.error(`❌ ARTICLE VALIDATION FAILED (${failures.length} issues out of ${validatedCount} checked):`);
  for (const f of failures) console.error("  -", f);
  process.exit(1);
}

const completedTotal = plan.filter((p) => p.status === "completed").length;
console.log(
  `✅ VALIDATED ${validatedCount} ARTICLES | Index rebuilt (${indexEntries.length}) | Plan completed: ${completedTotal}/${plan.length}`
);
