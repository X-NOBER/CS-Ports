// Cross-platform rebuild of the offline game (Node 18+ or Bun).
// Joins the .pNNN pieces, copies whole files, verifies every SHA-256, then
// optionally launches the game. Usage: bun rebuild.mjs [--launch]
import { createHash } from "node:crypto";
import { createReadStream, createWriteStream, existsSync } from "node:fs";
import { copyFile, mkdir, readFile, rm, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(await readFile(join(root, "manifest.json"), "utf8"));
const out = join(root, "CS2");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

let done = 0;
let bytes = 0;
for (const file of manifest.files) {
  const destination = join(out, file.path);
  await mkdir(dirname(destination), { recursive: true });
  const source = join(root, "data", file.path);
  if (file.parts) {
    const output = createWriteStream(destination);
    const hash = createHash("sha256");
    for (let part = 1; part <= file.parts; part++) {
      const piece = `${source}.p${String(part).padStart(3, "0")}`;
      if (!existsSync(piece)) throw new Error(`Missing piece: ${piece}`);
      await new Promise((resolve, reject) => {
        const input = createReadStream(piece);
        input.on("data", (chunk) => hash.update(chunk));
        input.on("error", reject);
        input.on("end", resolve);
        input.pipe(output, { end: false });
      });
    }
    await new Promise((resolve) => output.end(resolve));
    if (hash.digest("hex") !== file.sha256) throw new Error(`Checksum mismatch: ${file.path}`);
  } else {
    if (!existsSync(source)) throw new Error(`Missing file: ${source}`);
    await copyFile(source, destination);
    const hash = createHash("sha256");
    for await (const chunk of createReadStream(destination)) hash.update(chunk);
    if (hash.digest("hex") !== file.sha256) throw new Error(`Checksum mismatch: ${file.path}`);
  }
  bytes += await stat(destination).then((info) => info.size);
  if (++done % 500 === 0 || done === manifest.files.length)
    console.log(`${done}/${manifest.files.length} files, ${Math.round(bytes / 1e6)} MB`);
}
console.log(`Rebuilt into ${out}`);
if (process.argv.includes("--launch")) {
  const { spawn } = await import("node:child_process");
  spawn(join(out, "Play CS2.exe"), { cwd: out, detached: true, stdio: "ignore" }).unref();
}
