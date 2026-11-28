// Doppio poster entry: hand the X post in by copying POST.json to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const source = join(dir, "POST.json");
const text = readFileSync(source, "utf8");
const post = JSON.parse(text) as { url: string };
const statusId = post.url.split("/").at(-1) ?? "";
if (
  typeof post.url !== "string" ||
  !post.url.startsWith("https://x.com/") ||
  !/^\d+$/.test(statusId)
) {
  throw new Error("POST.json must name an https://x.com/ post URL with a numeric status id");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POST.json", text);
console.log(`entry post: ${post.url}`);
