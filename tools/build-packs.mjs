// Baut aus den JSON-Dateien in src/packs/<name>/ die LevelDB-Kompendien in packs/<name>/,
// die Foundry lädt. Läuft automatisch in GitHub Actions, lokal nur mit installiertem Node.
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";

const SRC = "src/packs";
const OUT = "packs";

// Fehlende _key-Felder ergänzen, damit man sie in den JSON-Dateien nicht von Hand pflegen muss.
function addKeys(doc) {
  if (!doc._id) throw new Error(`Item "${doc.name}" hat kein _id-Feld.`);
  doc._key ??= `!items!${doc._id}`;
  for (const effect of doc.effects ?? []) {
    if (!effect._id) throw new Error(`Ein Effekt in "${doc.name}" hat kein _id-Feld.`);
    effect._key ??= `!items.effects!${doc._id}.${effect._id}`;
  }
}

for (const name of readdirSync(SRC)) {
  const src = path.join(SRC, name);
  if (!statSync(src).isDirectory()) continue;
  const dest = path.join(OUT, name);
  rmSync(dest, { recursive: true, force: true });
  await compilePack(src, dest, { log: true, recursive: true, transformEntry: addKeys });
}
