// Verifies that every /images/... and /media/... path referenced in src/ and index.html
// exists inside public/ with an exact case-sensitive filename match, uses lowercase kebab-case
// ASCII filenames, and never points to broken /__l5e/ Lovable CDN paths or relative image paths.
// Runs automatically before every build (see "prebuild" in package.json).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const toPosix = (p) => p.replace(/\\/g, "/");
const relToRoot = (p) => toPosix(path.relative(ROOT, p));

// Build exact case-sensitive set of all files under public/
const publicFiles = walk(PUBLIC_DIR);
const publicExactSet = new Set();
const publicLowerMap = new Map();
const badPublicNames = [];

for (const abs of publicFiles) {
  const relPublic = "/" + toPosix(path.relative(PUBLIC_DIR, abs));
  publicExactSet.add(relPublic);
  publicLowerMap.set(relPublic.toLowerCase(), relPublic);

  if (relPublic.startsWith("/images/")) {
    // Enforce lowercase kebab-case ASCII filenames under public/images/
    const segments = relPublic.slice(1).split("/");
    const hasInvalid = segments.some((seg) => !/^[a-z0-9.-]+$/.test(seg));
    if (hasInvalid) {
      badPublicNames.push(relPublic);
    }
  }
}

const codeFiles = [
  ...walk(SRC_DIR).filter(
    (f) =>
      /\.(ts|tsx|js|jsx|css|html|json)$/.test(f) &&
      !f.endsWith(".asset.json") &&
      !/[\\/](test|__tests__)[\\/]/.test(f) &&
      !/\.(test|spec)\.[jt]sx?$/.test(f),
  ),
  path.join(ROOT, "index.html"),
].filter((f) => fs.existsSync(f));

const errors = [];
let checkedRefs = 0;

for (const file of codeFiles) {
  const relFile = relToRoot(file);
  const content = fs.readFileSync(file, "utf8");

  // 1. Block Lovable CDN /__l5e/ asset URLs and .asset.json imports
  if (content.includes("/__l5e/assets-v1/") || /\.asset\.json["']/.test(content)) {
    errors.push(
      `[FORBIDDEN LOVABLE ASSET] ${relFile} references /__l5e/assets-v1/ or .asset.json (store real files in public/images/ instead)`,
    );
  }

  // 2. Catch relative image paths like "./images/..." or "../images/..." or "images/..."
  for (const m of content.matchAll(/["'`](\.{1,2}\/images\/[^"'`\s)]+)["'`]/g)) {
    errors.push(
      `[RELATIVE PATH] ${relFile} uses "${m[1]}" — must use root-relative path starting with "/images/"`,
    );
  }
  for (const m of content.matchAll(/["'`](images\/[^"'`\s)]+)["'`]/g)) {
    errors.push(
      `[RELATIVE PATH] ${relFile} uses "${m[1]}" — must use root-relative path starting with "/images/"`,
    );
  }

  // 3. Check all literal /images/... and /media/... references (skip dynamic ${...} template strings)
  for (const m of content.matchAll(/["'`](\/(?:images|media)\/[^"'`\s)]+)["'`]/g)) {
    const ref = m[1];
    if (ref.includes("${")) continue;
    checkedRefs++;
    if (!publicExactSet.has(ref)) {
      const caseMatch = publicLowerMap.get(ref.toLowerCase());
      if (caseMatch) {
        errors.push(
          `[CASE MISMATCH] ${relFile} references "${ref}", but file on disk is "${caseMatch}"`,
        );
      } else {
        errors.push(`[MISSING FILE] ${relFile} references "${ref}", which does not exist in public/`);
      }
    }
  }
}

for (const bad of badPublicNames) {
  errors.push(
    `[INVALID FILENAME] public${bad} contains uppercase letters, spaces, underscores, or non-ASCII characters (use lowercase kebab-case ASCII)`,
  );
}

if (errors.length > 0) {
  console.error(`\nImage verification FAILED with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error(
    `\nFix all image paths so every static photo lives in public/images/ with lowercase kebab-case ASCII filenames and root-relative /images/... paths.\n`,
  );
  process.exit(1);
}

const totalImages = publicFiles.filter((f) => toPosix(path.relative(PUBLIC_DIR, f)).startsWith("images/")).length;
console.log(
  `Image check passed: ${checkedRefs} static path reference(s) verified across ${codeFiles.length} file(s), ${totalImages} file(s) in public/images/ checked.`,
);
