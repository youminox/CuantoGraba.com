#!/usr/bin/env node
/**
 * ISR Vault Management CLI for CuantoGraba.com
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function writeCompactPlan(plan) {
  const lines = plan.map((item) => JSON.stringify(item));
  fs.writeFileSync(PLAN_PATH, `[\n${lines.join(",\n")}\n]\n`, "utf8");
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

const cmd = process.argv[2] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const today = todayIso();

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed");
  const vault = plan.filter((p) => p.seoStatus === "vault");
  const unlockedNow = vault.filter((p) => p.releaseAt <= today);
  const completed = plan.filter((p) => p.status === "completed");
  const byMonth = {};
  for (const v of vault) {
    const m = v.releaseAt.slice(0, 7);
    byMonth[m] = (byMonth[m] || 0) + 1;
  }

  console.log("=== CuantoGraba.com ISR Vault Status ===");
  console.log(`Today ISO:        ${today}`);
  console.log(`Total planned:    ${plan.length} (completed on disk: ${completed.length})`);
  console.log(`Day-1 indexed:    ${indexed.length}`);
  console.log(`Vault scheduled:  ${vault.length} (unlocked today: ${unlockedNow.length})`);
  console.log("Monthly vault calendar:", byMonth);
} else if (cmd === "release") {
  const countIdx = process.argv.indexOf("--count");
  const count = countIdx >= 0 ? Number(process.argv[countIdx + 1]) : 5;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Provide a valid positive integer with --count N");
    process.exit(1);
  }

  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > today)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artPath)) {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  writeCompactPlan(plan);

  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const releasedSlugs = new Set(candidates.map((c) => c.slug));
    for (const row of idx) {
      if (releasedSlugs.has(row.slug)) {
        row.seoStatus = "indexed";
        row.releaseAt = today;
        row.publishedAt = today;
        row.updatedAt = today;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }

  console.log(`Released ${candidates.length} vault articles early to ${today}:`);
  for (const c of candidates) console.log(`  - ${c.slug} (${c.type})`);
} else {
  console.log("Usage: node scripts/manage_vault.mjs [status | release --count N]");
}
