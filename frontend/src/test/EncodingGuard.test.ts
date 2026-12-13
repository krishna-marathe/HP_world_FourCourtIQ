import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith("EncodingGuard.test.ts")) {
      results.push(full);
    }
  }
  return results;
}

describe("UTF-8 Encoding Integrity", () => {
  it("contains no UTF-8 mojibake sequences in frontend source files", () => {
    const srcRoot = path.resolve(__dirname, "..");
    const files = collectSourceFiles(srcRoot);
    const badMatches: string[] = [];
    const mojibakePattern = new RegExp(
      [
        "\\u00e2\\u20ac\\u201c",
        "\\u00e2\\u20ac\\u201d",
        "\\u00e2\\u2030\\u00a5",
        "\\u00c2\\u00b7",
        "\\u00c3[\\u0080-\\u00bf]",
      ].join("|")
    );

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      if (mojibakePattern.test(content)) {
        badMatches.push(path.relative(srcRoot, file));
      }
    }

    expect(badMatches).toEqual([]);
  });
});
