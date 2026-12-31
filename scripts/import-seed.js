require('dotenv').config();
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const {createClient} = require('@sanity/client');

// LET OP: dit script overschrijft een pagina volledig met de inhoud van
// het bijbehorende seed-bestand. Is die pagina sindsdien rechtstreeks in
// Sanity bewerkt (bijvoorbeeld door Sonja), draai dan EERST
// `node scripts/pull-seed.js <paginanaam>` om die wijzigingen hierheen
// te halen, voeg daar pas je toevoeging aan toe, en importeer dan pas.

const SEED_DIR = path.join(__dirname, '..', 'sanity', 'seed-data');

// Sanity vereist dat elk object in een array-veld een unieke `_key` heeft,
// anders kan de Studio de lijst niet bewerken ("Missing keys").
function addKeys(value) {
  if (Array.isArray(value)) {
    return value.map((item) => {
      const withKeys = addKeys(item);
      if (withKeys && typeof withKeys === 'object' && !Array.isArray(withKeys)) {
        return {_key: crypto.randomUUID(), ...withKeys};
      }
      return withKeys;
    });
  }
  if (value && typeof value === 'object') {
    const result = {};
    for (const [key, val] of Object.entries(value)) {
      result[key] = addKeys(val);
    }
    return result;
  }
  return value;
}

async function main() {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || 'production';
  const token = process.env.SANITY_API_TOKEN;

  if (!projectId || !token) {
    console.error('SANITY_PROJECT_ID en SANITY_API_TOKEN zijn verplicht (zie .env).');
    process.exit(1);
  }

  const client = createClient({projectId, dataset, apiVersion: '2024-01-01', token, useCdn: false});

  // Optioneel: geef één of meer paginanamen mee (zoals het bestand heet,
  // zonder .json) om ALLEEN die pagina's te importeren, bijvoorbeeld:
  //   node scripts/import-seed.js nieuwsbrief
  // Zonder argumenten worden alle pagina's geïmporteerd, zoals voorheen —
  // let op: dat overschrijft dan ook pagina's die je net in Sanity zelf
  // had bijgewerkt.
  const only = process.argv.slice(2);
  const allFiles = fs.readdirSync(SEED_DIR).filter((f) => f.endsWith('.json'));
  const files =
    only.length > 0 ? allFiles.filter((f) => only.includes(f.replace(/\.json$/, ''))) : allFiles;

  if (only.length > 0) {
    const missing = only.filter((name) => !files.some((f) => f === `${name}.json`));
    if (missing.length > 0) {
      console.error(`Onbekende pagina('s): ${missing.join(', ')}`);
      process.exit(1);
    }
  }

  for (const file of files) {
    const pageName = file.replace(/\.json$/, '');
    const type = `${pageName}Page`;
    const data = addKeys(JSON.parse(fs.readFileSync(path.join(SEED_DIR, file), 'utf8')));
    const doc = {_id: type, _type: type, ...data};
    await client.createOrReplace(doc);
    console.log(`Geïmporteerd: ${type}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
