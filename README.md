# DSA Charakteritems

Foundry-VTT-Modul (v14) für das System **DSA5**. Es enthält ein Item-Kompendium
„DSA Charakteritems“, dessen Einträge man per Drag & Drop auf einen Charakterbogen zieht.

## Installation in Foundry

1. Foundry-Setup → **Add-on-Module** → **Modul installieren**.
2. Unten bei **Manifest-URL** eintragen:
   `https://github.com/Ragmer740/dsa-charakteritems/releases/latest/download/module.json`
3. **Installieren**, danach das Modul in der Welt aktivieren
   (Spieleinstellungen → Module verwalten).
4. Das Kompendium „DSA Charakteritems“ erscheint im Kompendium-Tab.

## Aktualisieren

Foundry-Setup → Add-on-Module → **Updates prüfen** (bzw. beim Modul auf **Aktualisieren**).

## Items pflegen

- Jedes Item ist eine JSON-Datei in `src/packs/charakteritems/`.
- Pflichtfelder: `_id` (16 Zeichen, nur Buchstaben und Ziffern, eindeutig), `name`, `type`, `system`.
- Am einfachsten: Item in Foundry anlegen, Rechtsklick → **Daten exportieren**, Datei hier ablegen
  und ihr ein eigenes `_id` geben.
- Unterordner sind erlaubt.

## Neue Version veröffentlichen

1. `version` in `module.json` erhöhen (z. B. `0.1.0` → `0.2.0`).
2. Committen und auf `main` pushen.
3. GitHub Actions baut das Kompendium und erstellt das Release. Danach in Foundry aktualisieren.

Pushes ohne neue Versionsnummer erzeugen kein Release.
