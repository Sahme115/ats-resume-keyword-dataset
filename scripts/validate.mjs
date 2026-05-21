#!/usr/bin/env node
import { readFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "..", "data");
const MIN_PER_ROLE = 5;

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

const byRole = {};
for (const e of main) {
  byRole[e.role] = (byRole[e.role] || 0) + 1;
}
for (const [role, count] of Object.entries(byRole)) {
  if (count < MIN_PER_ROLE) {
    errors.push(`role '${role}' has only ${count} entries (minimum ${MIN_PER_ROLE})`);
  }
}

const byRoleDir = join(dataDir, "by-role");
for (const f of readdirSync(byRoleDir).filter((x) => x.endsWith(".json"))) {
  const subset = JSON.parse(readFileSync(join(byRoleDir, f), "utf8"));
  subset.forEach((e, i) => errors.push(...validateEntry(e, `${f}[${i}]`)));
  const expected = byRole[f.replace(".json", "")];
  if (expected !== undefined && subset.length !== expected) {
    errors.push(`${f}: split count ${subset.length} != main count ${expected}`);
  }
}

if (errors.length) {
  console.error("Validation FAILED:\n" + errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${main.length} entries, ${Object.keys(byRole).length} roles`);
for (const [r, c] of Object.entries(byRole).sort()) console.log(`  ${r}: ${c}`);
process.exit(0);
