// Stampa lo script use_figma di ibrido.js per una page: node tools/figma/spec/ibrido.mjs <page> [parte] [--riflusso]
// Le section (o le schede, da cui si risale alla section) sono quelle delle guide di famiglia di Corporate (04/11).
import { readFileSync } from 'node:fs';
const PAGINE = {
  display: { id: '17941:16838', parti: [
    ['18442:86875', '17941:48199', '17944:3590', '17941:48195', '17941:48196'],
    ['18442:86873', '18442:86874', '17941:48198', '17941:48197', '16315:119374'],
  ] },
  navigation: { id: '13194:219962', parti: [['17941:48345', '17941:48346', '17941:48347', '17941:48348', '17941:48349', '17941:48350']] },
  input: { id: '17941:16839', parti: [['17897:4124', '17897:4126']] },
  action: { id: '17941:16836', parti: [['17897:4122']] },
  overlays: { id: '18459:201', parti: [['18460:108']] },
  content: { id: '4292:29517', parti: [['4347:180709']] }, // sez-intro: niente riflusso, la page non è una fila di section
};
const [nome, parte = '0', ...flag] = process.argv.slice(2);
const p = PAGINE[nome];
if (!p) throw new Error('page: ' + Object.keys(PAGINE).join(' | '));
const secs = p.parti[Number(parte)];
if (!secs) throw new Error('parte inesistente');
const tpl = readFileSync(new URL('./ibrido.js', import.meta.url), 'utf8');
process.stdout.write(tpl.replace('/*PAGE*/null', JSON.stringify(p.id)).replace('/*SECTIONS*/[]', JSON.stringify(secs))
  .replace('/*RIFLUSSO*/false', String(flag.includes('--riflusso') || process.argv.includes('--riflusso'))));
