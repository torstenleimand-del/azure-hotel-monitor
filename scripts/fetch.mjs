// Henter dagens priser for sporede hoteller + konkurrenter og gemmer i data/.
import { readFile, writeFile } from 'node:fs/promises';
import { OFFSETS, CURRENCY } from './config.mjs';
import { API, getJSON, pool, median } from './lib.mjs';

const file = p => new URL('../data/' + p, import.meta.url);
const compset = JSON.parse(await readFile(file('compset.json'), 'utf8'));
const today = new Date(); today.setUTCHours(0, 0, 0, 0);
const iso = d => d.toISOString().slice(0, 10);
const addDays = n => { const d = new Date(today); d.setUTCDate(d.getUTCDate() + n); return d; };

const keys = new Set();
for (const h of Object.values(compset.hotels)) { if (h.key) keys.add(h.key); h.comps.forEach(c => keys.add(c.key)); }

const jobs = [];
for (const key of keys) for (const off of OFFSETS) jobs.push({ key, off });
let fails = 0;
const res = await pool(jobs, 4, async ({ key, off }) => {
  const ci = iso(addDays(off)), co = iso(addDays(off + 1));
  try {
    const r = await getJSON(`${API}/rates?hotel_key=${key}&chk_in=${ci}&chk_out=${co}&currency=${CURRENCY}`);
    const rates = (r?.rates || []).map(x => x.rate).filter(x => x > 0);
    return { key, off, min: rates.length ? Math.min(...rates) : null, med: median(rates), n: rates.length };
  } catch (e) { fails++; return { key, off, err: true }; }
});

// prices[key][off] = [min, median, antal udbydere]  (null = ingen ledige værelser fundet)
const prices = {};
for (const r of res) { if (r.err) continue; (prices[r.key] ||= {})[r.off] = r.n ? [r.min, r.med, r.n] : null; }

const date = iso(today);
await writeFile(file('latest.json'), JSON.stringify({ date, fetched: new Date().toISOString(), currency: CURRENCY, offsets: OFFSETS, prices }));

// Historik: kun minimumspris pr. hotel pr. ankomst-offset
let hist = {};
try { hist = JSON.parse(await readFile(file('history.json'), 'utf8')); } catch {}
hist[date] = Object.fromEntries(Object.entries(prices).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([o, x]) => [o, x ? x[0] : 0]))]));
const cutoff = iso(addDays(-400));
for (const d of Object.keys(hist)) if (d < cutoff) delete hist[d];
await writeFile(file('history.json'), JSON.stringify(hist));
console.log(`OK ${date}: ${jobs.length - fails}/${jobs.length} opslag, ${keys.size} hoteller`);
if (fails > jobs.length / 2) process.exit(1);
