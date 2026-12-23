import fs from "node:fs";
import path from "node:path";

const roots = ["content", "src"];
const pattern = /\[(TODO|CONFIRM):[^\]]*\]/g;
const findings = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(mdx?|tsx?|json)$/i.test(entry.name)) {
      const text = fs.readFileSync(full, "utf8");
      const lines = text.split(/\r?\n/);
      lines.forEach((line, idx) => {
        const matches = line.match(pattern);
        if (matches) {
          for (const m of matches) {
            findings.push({ file: full, line: idx + 1, marker: m });
          }
        }
      });
    }
  }
}

for (const root of roots) walk(root);

if (findings.length > 0) {
  console.log(`\n[check-placeholders] Found ${findings.length} pending marker(s):`);
  for (const f of findings) {
    console.log(`  - ${f.file}:${f.line} -> ${f.marker}`);
  }
  if (process.env.STRICT_PLACEHOLDERS === "1" || process.env.VERCEL_ENV === "production") {
    console.error("\n[check-placeholders] Failing production build because placeholder markers remain.");
    process.exit(1);
  }
} else {
  console.log("[check-placeholders] Clean: 0 pending [TODO]/[CONFIRM] markers.");
}
