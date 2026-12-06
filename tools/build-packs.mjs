// Baut aus den JSON-Dateien in src/packs/<name>/ die LevelDB-Kompendien in packs/<name>/,
// die Foundry lädt. Läuft automatisch in GitHub Actions, lokal nur mit installiertem Node.
//
// Die Foundry-CLI überspringt Einträge ohne _key stillschweigend. Deshalb werden die Items
// hier geprüft, um _key ergänzt und in build/packs/<name>/ zwischengespeichert.
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const SRC = "src/packs";
const STAGE = "build/packs";
const OUT = "packs";
const ID_PATTERN = /^[a-zA-Z0-9]{16}$/;

function findJsonFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findJsonFiles(full);
    return entry.isFile() && entry.name.endsWith(".json") ? [full] : [];
  });
}

function prepare(doc, file, seenIds) {
  const fail = (msg) => { throw new Error(`${file}: ${msg}`); };
  if (!ID_PATTERN.test(doc._id ?? "")) fail(`_id muss aus genau 16 Buchstaben/Ziffern bestehen (ist: "${doc._id}").`);
  if (seenIds.has(doc._id)) fail(`_id "${doc._id}" ist doppelt vergeben.`);
  if (!doc.name) fail("name fehlt.");
  if (!doc.type) fail("type fehlt.");
  seenIds.add(doc._id);
  doc._key = `!items!${doc._id}`;
  for (const effect of doc.effects ?? []) {
    if (!ID_PATTERN.test(effect._id ?? "")) fail(`Effekt "${effect.name}" braucht ein _id aus 16 Buchstaben/Ziffern.`);
    effect._key = `!items.effects!${doc._id}.${effect._id}`;
  }
  return doc;
}

for (const name of readdirSync(SRC)) {
  const src = path.join(SRC, name);
  if (!statSync(src).isDirectory()) continue;

  const files = findJsonFiles(src);
  if (files.length === 0) throw new Error(`${src}: keine Items gefunden.`);

  const stage = path.join(STAGE, name);
  rmSync(stage, { recursive: true, force: true });
  mkdirSync(stage, { recursive: true });
  const seenIds = new Set();
  for (const file of files) {
    const doc = prepare(JSON.parse(readFileSync(file, "utf8")), file, seenIds);
    writeFileSync(path.join(stage, `${doc._id}.json`), JSON.stringify(doc));
  }

  const dest = path.join(OUT, name);
  rmSync(dest, { recursive: true, force: true });
  await compilePack(stage, dest, { log: true });
  console.log(`Kompendium "${name}": ${seenIds.size} Items gebaut.`);
}
