// Bygger data/compset.json: for hvert sporet hotel de nærmeste sammenlignelige hoteller.
import { writeFile } from 'node:fs/promises';
import { CITIES, TRACKED, COMPSET } from './config.mjs';
import { API, getJSON, km } from './lib.mjs';

const lists = {};
for (const [cid, c] of Object.entries(CITIES)) {
  const all = [];
  for (let off = 0; ; off += 100) {
    const r = await getJSON(`${API}/list?location_key=${c.location_key}&limit=100&offset=${off}&sort=best_value`);
    if (!r?.list?.length) break;
    all.push(...r.list);
    if (off + 100 >= r.total_count) break;
  }
  const seen = new Map();
  for (const h of all) if (h.geo?.latitude && !seen.has(h.key)) seen.set(h.key, {
    key: h.key, name: h.name, type: h.accommodation_type,
    lat: h.geo.latitude, lon: h.geo.longitude,
    rating: h.review_summary?.rating ?? null, reviews: h.review_summary?.count ?? 0, url: h.url,
  });
  lists[cid] = [...seen.values()];
  console.log(cid, lists[cid].length, 'steder');
}

const trackedKeys = new Set(TRACKED.map(t => t.key).filter(Boolean));
const out = { built: new Date().toISOString(), hotels: {} };
for (const t of TRACKED) {
  const list = lists[t.city];
  const self = t.key ? list.find(h => h.key === t.key) : null;
  const pos = self ? { lat: self.lat, lon: self.lon } : { lat: t.lat, lon: t.lon };
  if (!pos.lat) { console.warn('Ingen position for', t.id); continue; }
  const type = t.type || self?.type || 'Hotel';
  const radius = list.length < 300 ? COMPSET.radiusKmSmallCity : COMPSET.radiusKm;
  const minRev = list.length < 300 ? COMPSET.minReviewsSmallCity : COMPSET.minReviews;
  const near = list
    .filter(h => !trackedKeys.has(h.key) && h.reviews >= minRev)
    .map(h => ({ ...h, km: +km(pos, h).toFixed(2) }))
    .filter(h => h.km <= radius)
    .sort((a, b) => a.km - b.km);
  let comps = near.filter(h => h.type === type).slice(0, COMPSET.size);
  // For få af samme type (fx lejligheder): fyld op med nærmeste andre steder
  if (comps.length < 4) comps = [...comps, ...near.filter(h => h.type !== type)].slice(0, COMPSET.size);
  out.hotels[t.id] = { ...t, cityName: CITIES[t.city].name, ...pos, rating: self?.rating ?? null, reviews: self?.reviews ?? null, url: self?.url ?? null, comps };
  console.log(t.id, '→', comps.length, 'konkurrenter');
}
await writeFile(new URL('../data/compset.json', import.meta.url), JSON.stringify(out, null, 1));
