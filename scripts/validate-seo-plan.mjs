#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Auditor for CuantoGraba.com data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const EXPECTED_TOTAL = 320;
const EXPECTED_TRANS = 160;
const EXPECTED_INFO = 160;
const EXPECTED_IMAGES = 20;
const EXPECTED_INDEXED = 64;
const EXPECTED_VAULT = 256;
const VALID_SUBTYPES = new Set([
  "top-ranking",
  "single-product",
  "product-type",
  "brand",
  "vs-comparison",
]);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

if (plan.length !== EXPECTED_TOTAL) {
  errors.push(`Total count ${plan.length} !== ${EXPECTED_TOTAL}`);
}

const trans = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
if (trans.length !== EXPECTED_TRANS) errors.push(`Transactional count ${trans.length} !== ${EXPECTED_TRANS}`);
if (info.length !== EXPECTED_INFO) errors.push(`Informational count ${info.length} !== ${EXPECTED_INFO}`);

const reqImg = plan.filter((p) => p.requiresImage === true);
if (reqImg.length !== EXPECTED_IMAGES) {
  errors.push(`requiresImage count ${reqImg.length} !== ${EXPECTED_IMAGES}`);
}
for (const r of reqImg) {
  if (r.type !== "transactional") errors.push(`Image assigned to non-transactional: ${r.slug}`);
  if (r.seoStatus !== "indexed") errors.push(`Image item not in Day-1 indexed wave: ${r.slug}`);
  if (!r.uniqueVisualBrief) errors.push(`Image item missing uniqueVisualBrief: ${r.slug}`);
}

const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
if (indexed.length !== EXPECTED_INDEXED) errors.push(`Indexed count ${indexed.length} !== ${EXPECTED_INDEXED}`);
if (vault.length !== EXPECTED_VAULT) errors.push(`Vault count ${vault.length} !== ${EXPECTED_VAULT}`);

const seenSlugs = new Set();
const seenTitles = new Set();
const seenKws = new Set();
const seenMeta = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));
const indexedPerCluster = {};
const subtypesCount = {};

for (const item of plan) {
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);
  if (seenSlugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  seenSlugs.add(item.slug);

  const normTitle = item.title.trim().toLowerCase();
  if (seenTitles.has(normTitle)) errors.push(`Duplicate title: ${item.title}`);
  seenTitles.add(normTitle);

  const normKw = item.primaryKeyword.trim().toLowerCase();
  if (seenKws.has(normKw)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  seenKws.add(normKw);

  const normMeta = item.metaDescription.trim().toLowerCase();
  if (seenMeta.has(normMeta)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  seenMeta.add(normMeta);

  if (item.title.length < 35 || item.title.length > 72) {
    errors.push(`Title length out of bounds (${item.title.length}): ${item.slug}`);
  }
  if (item.metaDescription.length < 120 || item.metaDescription.length > 168) {
    errors.push(`Meta description length out of bounds (${item.metaDescription.length}): ${item.slug}`);
  }

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}: ${item.transactionalSubtype}`);
    }
    subtypesCount[item.transactionalSubtype] = (subtypesCount[item.transactionalSubtype] || 0) + 1;
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`minWords < 1100 on transactional ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) errors.push(`Non-null subtype on informational ${item.slug}`);
    if (item.requiresImage) errors.push(`requiresImage true on informational ${item.slug}`);
    if (item.minWords < 850) errors.push(`minWords < 850 on informational ${item.slug}`);
  }

  if (item.seoStatus === "indexed") {
    indexedPerCluster[item.cluster] = (indexedPerCluster[item.cluster] || 0) + 1;
  }

  // Verify progressive interlinking rule: relatedClusterSlugs MUST have releaseAt <= item.releaseAt
  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Unknown related slug ${rel} in ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `Forward link violation: ${item.slug} (${item.releaseAt}) links to future vault item ${rel} (${target.releaseAt})`
      );
    }
  }
}

// Check every cluster has >= 3 indexed items on Day 1
for (const [cl, cnt] of Object.entries(indexedPerCluster)) {
  if (cnt < 3) errors.push(`Cluster ${cl} has fewer than 3 Day-1 indexed items (${cnt})`);
}

// Check vault drip monthly & daily smoothness (no spikes)
const byDate = {};
const byMonth = {};
for (const v of vault) {
  byDate[v.releaseAt] = (byDate[v.releaseAt] || 0) + 1;
  const ym = v.releaseAt.slice(0, 7);
  byMonth[ym] = (byMonth[ym] || 0) + 1;
}
for (const [d, c] of Object.entries(byDate)) {
  if (c > 4) errors.push(`Vault daily spike on ${d}: ${c} items`);
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}

console.log("✅ SEO PLAN AUDIT PASSED 100%");
console.log("Total:", plan.length, "| Trans:", trans.length, "| Info:", info.length);
console.log("Subtypes:", subtypesCount);
console.log("Indexed Day 1:", indexed.length, "| Images:", reqImg.length, "| Vault:", vault.length);
console.log("Indexed per cluster:", indexedPerCluster);
console.log("Vault release by month:", byMonth);
