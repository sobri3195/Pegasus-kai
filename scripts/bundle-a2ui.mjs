import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, promises as fs, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const HASH_FILE = path.join(ROOT_DIR, "src/canvas-host/a2ui/.bundle.hash");
const OUTPUT_FILE = path.join(ROOT_DIR, "src/canvas-host/a2ui/a2ui.bundle.js");
const A2UI_RENDERER_DIR = path.join(ROOT_DIR, "vendor/a2ui/renderers/lit");
const A2UI_APP_DIR = path.join(ROOT_DIR, "apps/shared/OpenClawKit/Tools/CanvasA2UI");

if (!existsSync(A2UI_RENDERER_DIR) || !existsSync(A2UI_APP_DIR)) {
    console.log("A2UI sources missing; keeping prebuilt bundle.");
    process.exit(0);
}

const INPUT_PATHS = [
    path.join(ROOT_DIR, "package.json"),
    path.join(ROOT_DIR, "pnpm-lock.yaml"),
    A2UI_RENDERER_DIR,
    A2UI_APP_DIR,
];

async function walk(entryPath, files) {
    const st = await fs.stat(entryPath);
    if (st.isDirectory()) {
        const entries = await fs.readdir(entryPath);
        for (const entry of entries) {
            await walk(path.join(entryPath, entry), files);
        }
        return;
    }
    files.push(entryPath);
}

async function computeHash() {
    const files = [];
    for (const input of INPUT_PATHS) {
        if (existsSync(input)) {
            await walk(input, files);
        }
    }

    function normalize(p) {
        return p.split(path.sep).join("/");
    }

    files.sort((a, b) => normalize(a).localeCompare(normalize(b)));

    const hash = createHash("sha256");
    for (const filePath of files) {
        const rel = normalize(path.relative(ROOT_DIR, filePath));
        hash.update(rel);
        hash.update("\0");
        hash.update(await fs.readFile(filePath));
        hash.update("\0");
    }

    return hash.digest("hex");
}

const currentHash = await computeHash();
if (existsSync(HASH_FILE)) {
    const previousHash = readFileSync(HASH_FILE, "utf8").trim();
    if (previousHash === currentHash && existsSync(OUTPUT_FILE)) {
        console.log("A2UI bundle up to date; skipping.");
        process.exit(0);
    }
}

console.log("Bundling A2UI...");
console.log(`Running tsc on ${path.join(A2UI_RENDERER_DIR, "tsconfig.json")}...`);

const tscResult = spawnSync("pnpm", ["exec", "tsc", "-p", `"${path.join(A2UI_RENDERER_DIR, "tsconfig.json")}"`], {
    stdio: "inherit",
    shell: true,
});

console.log(`tsc status: ${tscResult.status}`);
if (tscResult.status !== 0) {
    console.error("A2UI tsc failed.");
    process.exit(tscResult.status || 1);
}

console.log(`Running rolldown on ${path.join(A2UI_APP_DIR, "rolldown.config.mjs")}...`);
const rolldownResult = spawnSync("pnpm", ["exec", "rolldown", "-c", `"${path.join(A2UI_APP_DIR, "rolldown.config.mjs")}"`], {
    stdio: "inherit",
    shell: true,
});

console.log(`rolldown status: ${rolldownResult.status}`);
if (rolldownResult.status !== 0) {
    console.error("A2UI rolldown failed.");
    process.exit(rolldownResult.status || 1);
}

await fs.writeFile(HASH_FILE, currentHash);
console.log("A2UI bundling completed.");
