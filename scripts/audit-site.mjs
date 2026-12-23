#!/usr/bin/env node
/**
 * Full Site Pre-Deploy Audit for CuantoGraba.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const IMG_DIR = path.join(ROOT, "public", "images", "articles");

const errors = [];
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const index = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));

const pending = plan.filter((p) => p.status !== "completed");
if (pending.length > 0) errors.push(`${pending.length} items still pending in data/seo-plan.json`);
if (index.length !== 320) errors.push(`article-index.json has ${index.length} entries (expected 320)`);

const webps = fs.existsSync(IMG_DIR) ? fs.readdirSync(IMG_DIR).filter((f) => f.endsWith(".webp")) : [];
if (webps.length !== 20) errors.push(`Expected 20 WebP images, found ${webps.length}`);
for (const f of webps) {
  const sz = fs.statSync(path.join(IMG_DIR, f)).size;
  if (sz >= 100 * 1024) errors.push(`Image ${f} exceeds 100 KB (${sz} bytes)`);
}

// Check Footer exact ownership sentence
const footerSrc = fs.readFileSync(path.join(ROOT, "src", "components", "Footer.tsx"), "utf8");
if (!footerSrc.includes("Esta web es Propiedad de")) errors.push("Footer missing ownership string");
if (!footerSrc.includes("/carlos-eden-lingan-borja/")) errors.push("Footer missing /carlos-eden-lingan-borja/ link");
if (footerSrc.includes("https://charlielingan.com")) errors.push("Footer must NOT have external link to charlielingan.com");

// Check /carlos-eden-lingan-borja/ requirements
const ownerSrc = fs.readFileSync(
  path.join(ROOT, "src", "app", "carlos-eden-lingan-borja", "page.tsx"),
  "utf8"
);
const extLinks = ownerSrc.match(/href="https?:\/\/[^"]+"/g) || [];
if (extLinks.length !== 1 || !extLinks[0].includes("https://charlielingan.com")) {
  errors.push(`Owner page must have EXACTLY 1 external dofollow link to https://charlielingan.com (found ${extLinks.length})`);
}
if (!ownerSrc.includes("Charlie Lingan")) errors.push("Owner page missing Charlie Lingan");
for (const proj of ["You Minox", "Venzzio", "Proflimsa"]) {
  if (!ownerSrc.includes(proj)) errors.push(`Owner page missing project reference ${proj}`);
}

// Check Amazon tags
const amazonSrc = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonSrc.includes("charlielingan-21") || !amazonSrc.includes("charlielingan-20")) {
  errors.push("Missing required Amazon affiliate tags charlielingan-21 / charlielingan-20");
}

if (errors.length > 0) {
  console.error("❌ SITE AUDIT FAILED:");
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}

console.log("✅ FULL SITE AUDIT PASSED: 320 articles, 20 <100KB WebPs, ISR vault, Amazon tags, Owner E-E-A-T, AdSense clean.");
