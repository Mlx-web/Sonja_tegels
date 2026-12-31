require('dotenv').config();
const fs = require('fs');
const path = require('path');
const {createClient} = require('@sanity/client');

const SEED_DIR = path.join(__dirname, '..', 'sanity', 'seed-data');

// Haalt de huidige, gepubliceerde inhoud uit Sanity op en zet die terug
// in sanity/seed-data/*.json. Dit is het omgekeerde van import-seed.js.
//
// Gebruik dit ALTIJD eerst, voordat je iets toevoegt aan een bestaande
// pagina in de seed-data, en pas daarna import-seed.js draaien voor
// precies die pagina. Zo overschrijf je nooit meer wijzigingen die
// iemand rechtstreeks in Sanity heeft gemaakt: je begint met wat er al
// staat, en voegt daar alleen het nieuwe aan toe.
//
//   node scripts/pull-seed.js                 (alle pagina's)
//   node scripts/pull-seed.js nieuwsbrief      (alleen deze pagina)

function stripSystemFields(doc) {
  if (!doc || typeof doc !== 'object') return doc;
  const {_id, _type, _rev, _createdAt, _updatedAt, ...rest} = doc;
  return rest;
}

async function main() {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || 'production';

  if (!projectId) {
    console.error('SANITY_PROJECT_ID is verplicht (zie .env).');
    process.exit(1);
  }

  const client = createClient({projectId, dataset, apiVersion: '2024-01-01', useCdn: false});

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
    const doc = await client.fetch(`*[_type == $type][0]`, {type});

    if (!doc) {
      console.log(`Overgeslagen (nog niet in Sanity): ${type}`);
      continue;
    }

    const clean = stripSystemFields(doc);
    fs.writeFileSync(path.join(SEED_DIR, file), JSON.stringify(clean, null, 2) + '\n');
    console.log(`Opgehaald: ${type}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
