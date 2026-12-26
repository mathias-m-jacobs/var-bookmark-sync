import { readFileSync, renameSync, writeFileSync } from "node:fs";
const lines = readFileSync(process.argv[2], "utf8").trim().split("\n");
const out: string[] = [];
for (const line of lines) {
  const item = JSON.parse(line);
  for (const m of String(item.css ?? "").matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)) {
    out.push(`${m[1]}=${m[2].trim()}`);
  }
}
writeFileSync("vars.kv.tmp", out.join("\n") + "\n");
renameSync("vars.kv.tmp", "vars.kv");