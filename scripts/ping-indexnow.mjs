import fs from 'node:fs';
import path from 'node:path';

const HOST = 'www.landsmultiservices.com';
const KEY = 'a975e67de1714784914d7a05227619e6';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), 'dist', 'sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('No se encontró dist/sitemap-0.xml. Ejecuta primero: npm run build');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error('No se encontraron URLs en dist/sitemap-0.xml');
  process.exit(1);
}

console.log(`Enviando ${urlList.length} URLs a IndexNow para ${HOST}...`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

const text = await response.text();
if (response.ok) {
  console.log(`OK IndexNow aceptó el envío (HTTP ${response.status}).`);
  for (const u of urlList) {
    console.log(`  - ${u}`);
  }
} else {
  console.error(`Error al notificar IndexNow (HTTP ${response.status}): ${text}`);
  process.exit(1);
}
