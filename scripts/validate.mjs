#!/usr/bin/env node
/**
 * Validate keywords.json schema and by-role splits.
 * Usage: node scripts/validate.mjs
 */
import { readFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "..", "data");

const REQUIRED = ["role", "level", "category", "keyword", "synonyms", "example_bullet"];
const LEVELS = new Set(["junior", "mid", "senior", "staff", "lead"]);

function validateEntry(e, i) {
  const errs = [];
  for (const k of REQUIRED) {
    if (e[k] === undefined || e[k] === "") errs.push(`entry ${i}: missing ${k}`);
  }
  if (!Array.isArray(e.synonyms)) errs.push(`entry ${i}: synonyms must be array`);
  if (e.level && !LEVELS.has(e.level)) errs.push(`entry ${i}: unknown level ${e.level}`);
  return errs;
}

const main = JSON.parse(readFileSync(join(dataDir, "keywords.json"), "utf8"));
let errors = [];
main.forEach((e, i) => errors.push(...validateEntry(e, i)));

const byRoleDir = join(dataDir, "by-role");
for (const f of readdirSync(byRoleDir).filter((x) => x.endsWith(".json"))) {
  const subset = JSON.parse(readFileSync(join(byRoleDir, f), "utf8"));
  subset.forEach((e, i) => errors.push(...validateEntry(e, `${f}[${i}]`)));
}

if (errors.length) {
  console.error("Validation FAILED:\n" + errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${main.length} entries in keywords.json`);
process.exit(0);
