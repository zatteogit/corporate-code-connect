#!/usr/bin/env node
/**
 * Variabili locali del file Figma, lette dalla REST API e riscritte in due
 * formati: una tabella TSV leggibile e un documento DTCG per il confronto con
 * il codice (`.claude/skills/figma-code-sync/assets/dtcg-verify.mjs`).
 *
 *   FIGMA_TOKEN=… node tools/figma/variabili.mjs [--file=KEY] [--modo=NOME]
 *                                               [--out=DIR] [--rileggi]
 *
 * Perché non `figma-census.js` con CENSUS="dtcg": la risposta di `use_figma` è
 * tagliata a 20kb e questa libreria ha 415 variabili locali. La REST le dà
 * tutte in una chiamata, senza connettore, ed è ripetibile in cloud.
 *
 * Il formato DTCG in uscita è quello del censimento (nomi prefissati con la
 * collection, alias come `{Collection.gruppo.nome}`, colori in hex, FLOAT senza
 * unità e marcati `unitless`), così i due file sono confrontabili fra loro.
 *
 * DTCG non ha il concetto di modo: un'esecuzione = un modo. `--modo=dark`
 * sceglie quel modo in ogni collection che ce l'ha, e il primo modo nelle
 * altre; la scelta effettiva finisce in `$extensions.com.figma.modePerCollection`.
 */

import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const FILE_KEY = arg("file", process.env.FIGMA_FILE_KEY || "O5pxcEoEBZW5F8VgBo6LiT");
const MODO = arg("modo", "");
const OUT = path.resolve(repoRoot, arg("out", "scratchpad/figma"));
const RILEGGI = argv.includes("--rileggi");

const rawPath = path.join(OUT, "variabili-locali.json");

async function scarica() {
  const token = process.env.FIGMA_TOKEN;
  if (!token) {
    throw new Error("FIGMA_TOKEN assente: passalo in ambiente alla singola chiamata, mai in un file tracciato.");
  }
  const res = await fetch(`https://api.figma.com/v1/files/${FILE_KEY}/variables/local`, {
    headers: { "X-Figma-Token": token },
  });
  if (!res.ok) {
    throw new Error(`REST /variables/local ha risposto ${res.status} ${res.statusText}: ${(await res.text()).slice(0, 300)}`);
  }
  const body = await res.json();
  if (body.error || !body.meta) throw new Error(`risposta senza meta: ${JSON.stringify(body).slice(0, 300)}`);
  return body;
}

const hex = ({ r, g, b, a }) => {
  const q = (x) => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, "0");
  return `#${q(r)}${q(g)}${q(b)}${a < 1 ? q(a) : ""}`;
};

const TIPO_DTCG = { COLOR: "color", FLOAT: "number", STRING: "string", BOOLEAN: "boolean" };

function main(body) {
  const { variables, variableCollections } = body.meta;
  const locali = Object.values(variableCollections).filter((c) => !c.remote);
  if (!locali.length) throw new Error("nessuna collection locale: è un file consumatore, non la libreria che possiede i token.");

  // Nome completo, prefissato con la collection: due collection possono avere
  // variabili omonime, e senza prefisso gli alias non si risolvono.
  const nomeDi = (v) => {
    const c = variableCollections[v.variableCollectionId];
    return `${c ? c.name : "?"}/${v.name.replace(/\s*\/\s*/g, "/")}`;
  };

  // ── TSV ────────────────────────────────────────────────────────────────────
  const righe = [];
  for (const c of locali) {
    for (const id of c.variableIds) {
      const v = variables[id];
      if (!v) continue;
      const valori = c.modes.map((m) => {
        const raw = v.valuesByMode[m.modeId];
        if (raw && raw.type === "VARIABLE_ALIAS") {
          const t = variables[raw.id];
          return t ? `-> ${nomeDi(t)}` : `-> (id ${raw.id} non risolto)`;
        }
        if (raw && typeof raw.r === "number") return hex(raw);
        return String(raw);
      });
      righe.push([
        c.name,
        v.name,
        v.resolvedType,
        valori.join(" | "),
        (v.scopes || []).join(","),
        (v.description || "").replace(/\s+/g, " ").trim(),
      ]);
    }
  }
  righe.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
  const tsv = [
    ["collection", "nome", "tipo", `valori (${locali.map((c) => c.modes.map((m) => m.name).join("/")).join(" · ")})`, "scopes", "descrizione"].join("\t"),
    ...righe.map((r) => r.join("\t")),
  ].join("\n");

  // ── DTCG ───────────────────────────────────────────────────────────────────
  const tokens = {};
  const rifiuti = [];
  const modiUsati = {};
  let emessi = 0;

  for (const c of locali) {
    const modo = c.modes.find((m) => m.name === MODO) ?? c.modes[0];
    modiUsati[c.name] = modo.name + (MODO && modo.name !== MODO ? ` (chiesto "${MODO}", assente)` : "");
    for (const id of c.variableIds) {
      const v = variables[id];
      if (!v) { rifiuti.push({ token: `${c.name}/(id ${id})`, perche: "id dichiarato dalla collection ma assente dal file" }); continue; }
      const p = nomeDi(v);
      // I nomi DTCG non possono contenere `.` `{` `}` né iniziare con `$`.
      if (/[.{}]/.test(v.name) || v.name.startsWith("$")) {
        rifiuti.push({ token: p, perche: "nome non è un path DTCG legale (contiene . { } o inizia con $)" });
        continue;
      }
      const raw = v.valuesByMode[modo.modeId];
      let $value;
      if (raw && raw.type === "VARIABLE_ALIAS") {
        const t = variables[raw.id];
        if (!t) { rifiuti.push({ token: p, perche: `alias verso ${raw.id}, non presente fra le variabili del file (remota o cancellata-ma-ancora-legata)` }); continue; }
        $value = `{${nomeDi(t).replace(/\//g, ".")}}`;
      } else if (v.resolvedType === "COLOR") {
        if (!raw || typeof raw.r !== "number") { rifiuti.push({ token: p, perche: `colore non risolvibile nel modo ${modo.name}` }); continue; }
        $value = hex(raw);
      } else {
        // Un FLOAT di Figma non porta unità: esce come `number`, e dtcg-verify
        // si rifiuta di confrontarlo con un `px`/`rem` senza --assume-unit.
        $value = raw;
      }
      const ext = {
        ...(v.scopes?.length && !v.scopes.includes("ALL_SCOPES") ? { scopes: v.scopes } : {}),
        ...(Object.keys(v.codeSyntax || {}).length ? { codeSyntax: v.codeSyntax } : {}),
        ...(v.resolvedType === "FLOAT" ? { unitless: true } : {}),
        ...(v.hiddenFromPublishing ? { hiddenFromPublishing: true } : {}),
      };
      let nodo = tokens;
      const parti = p.split("/");
      for (const seg of parti.slice(0, -1)) nodo = (nodo[seg] ??= {});
      nodo[parti[parti.length - 1]] = {
        $value,
        $type: TIPO_DTCG[v.resolvedType] ?? "string",
        ...(v.description?.trim() ? { $description: v.description.trim() } : {}),
        ...(Object.keys(ext).length ? { $extensions: { "com.figma": ext } } : {}),
      };
      emessi++;
    }
  }

  const dtcg = {
    $schema: "https://design-tokens.github.io/community-group/format/",
    $description: `Variabili locali di ${FILE_KEY}, lette via REST il ${new Date().toISOString().slice(0, 10)}. Generato da tools/figma/variabili.mjs: non modificare a mano.`,
    $extensions: {
      "com.figma": {
        fileKey: FILE_KEY,
        modo: MODO || "(primo modo di ogni collection)",
        modePerCollection: modiUsati,
        modi: [...new Set(locali.flatMap((c) => c.modes.map((m) => m.name)))],
        collections: locali.map((c) => c.name),
        dichiarate: locali.reduce((n, c) => n + c.variableIds.length, 0),
        emesse: emessi,
        rifiutate: rifiuti.length,
        rifiuti: rifiuti.slice(0, 40),
        avvertenza: "stili di testo ed effetto NON sono variabili: sono compositi senza modi e non compaiono qui.",
      },
    },
    tokens,
  };

  return { tsv, dtcg, emessi, rifiuti, modiUsati, locali };
}

const body = !RILEGGI && existsSync(rawPath)
  ? JSON.parse(readFileSync(rawPath, "utf8"))
  : await scarica().then((b) => { mkdirSync(OUT, { recursive: true }); writeFileSync(rawPath, JSON.stringify(b, null, 2)); return b; });

const { tsv, dtcg, emessi, rifiuti, modiUsati, locali } = main(body);
mkdirSync(OUT, { recursive: true });
const tsvPath = path.join(OUT, "variabili-locali.tsv");
const dtcgPath = path.join(OUT, `variabili${MODO ? `-${MODO}` : ""}.dtcg.json`);
writeFileSync(tsvPath, tsv + "\n");
writeFileSync(dtcgPath, JSON.stringify(dtcg, null, 2) + "\n");

console.log(JSON.stringify({
  file: FILE_KEY,
  collectionLocali: locali.map((c) => `${c.name} (${c.variableIds.length}, modi: ${c.modes.map((m) => m.name).join("/")})`),
  modiUsati,
  emesse: emessi,
  rifiutate: rifiuti.length,
  rifiuti: rifiuti.slice(0, 10),
  scritti: [path.relative(repoRoot, tsvPath), path.relative(repoRoot, dtcgPath)],
}, null, 2));
