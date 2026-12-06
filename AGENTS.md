# Hinweise für KI-Agenten

Foundry-VTT-Modul (v14) für das System DSA5. Es enthält nur ein Item-Kompendium,
dessen Einträge auf den Charakterbogen gezogen werden.

## Öffentliches Repo: keine Regeltexte

- Dieses Repo ist öffentlich (nötig für den Foundry-Download). Hier landen **keine** Inhalte aus
  DSA-PDFs oder offiziellen Kompendien (Beschreibungen, Regeln, Voraussetzungen, Werte-Tabellen).
- Inhalte aus den eigenen PDFs des Nutzers werden im privaten Ordner `D:\DSA\dsa5-ergaenzung`
  verarbeitet und per Foundry-MCP direkt in die Welt importiert.

## Commits

- **Regelmäßig committen, in kleinen, in sich sinnvollen Schritten.** Ein Commit = eine Änderung,
  die man in einem Satz beschreiben kann (z. B. ein neues Item oder eine Gruppe zusammengehöriger
  Items, eine Workflow-Anpassung, eine Doku-Änderung). Nicht alles am Ende in einen Commit packen.
- Werkzeug-/Build-Änderungen, Item-Inhalte und Versionserhöhungen getrennt committen.
- Commit-Nachrichten auf Deutsch, kurz und im Präsens/Imperativ
  (z. B. „Items: Heiltrank und Kletterseil hinzufügen“).
- Nach jedem Commit auf `main` pushen (git und `gh` sind eingerichtet). Ein Push ohne neue
  Versionsnummer löst kein Release aus und ist daher gefahrlos.
- Bestehende, bereits gepushte Commits nicht umschreiben (kein amend/rebase/force-push).

## Release

- Ein Release entsteht nur, wenn `version` in `module.json` neu ist: GitHub Actions baut dann das
  Kompendium und veröffentlicht `module.json` und `module.zip`. Der Nutzer aktualisiert danach
  nur in der Foundry-Adminoberfläche.
- Die Versionserhöhung ist ein eigener Commit am Ende einer Reihe von Änderungen, nicht bei jedem
  Commit. Vorher mit dem Nutzer klären, ob veröffentlicht werden soll.
- Nach dem Push den Workflow prüfen (`gh run watch`) und im Log nach „Kompendium … Items gebaut“
  schauen.

## Items

- Jedes Item ist eine JSON-Datei in `src/packs/charakteritems/` (Unterordner erlaubt).
- Pflicht: `_id` (genau 16 Buchstaben/Ziffern, eindeutig), `name`, `type`, `system`.
  `_key` wird beim Build automatisch gesetzt, nicht von Hand pflegen.
- Datenformat am besten aus der echten Welt übernehmen (Foundry-MCP `foundry-mcp` oder
  „Daten exportieren“ in Foundry), weil sich die DSA5-Felder je Version unterscheiden können.

### Erkenntnisse aus Tests (2026-12-06, DSA5 8.2.5, Foundry 14.371)

- Das Kompendium lädt, und Items kommen ohne Datenverlust am Charakter an.
- Damit Ausrüstung sich wie ein Behältnis verhält (z. B. Rucksack), braucht sie
  `equipmentType: "bags"`, ein Fassungsvermögen (`capacity`) über 0 und `worn.wearable: true`.
  Das genaue Feldformat vor dem Schreiben per MCP an einem offiziellen Item aus `dsa5-core`
  (z. B. „Lederrucksack“) nachsehen.
- Drag & Drop aus dem Kompendium auf den Bogen funktioniert (Item landet im Inventar), auch von
  Hand mit der Maus vom Nutzer bestätigt. Gleichnamige
  Items stapelt DSA5 beim Drop (Anzahl wird erhöht) statt ein zweites anzulegen.
- Browser-Automatisierung (eingebauter Browser von Claude Desktop) erzeugt keine echten
  HTML5-Drag-Ereignisse. Zum Testen `dragstart`/`drop` per Skript in der Seite auslösen oder den
  Nutzer einmal von Hand ziehen lassen.
- In der Welt gibt es den Test-Charakter „Testheld (Modultest)“ für Tests. Andere Charaktere
  nicht verändern.

## Umgebung

- Lokal ist kein Node installiert, das Kompendium wird nur in GitHub Actions gebaut
  (`tools/build-packs.mjs`, Foundry-CLI 3.x).
- Foundry läuft auf einem fremden Server; es gibt keinen direkten Dateizugriff.
