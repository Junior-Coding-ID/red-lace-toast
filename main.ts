import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryUrl = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryUrl, "utf8");
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${text.length}`);
}
console.log("entry characters:", text.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log("wrote /output/entry.txt");
