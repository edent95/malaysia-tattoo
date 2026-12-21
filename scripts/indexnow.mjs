// Tells Bing and other IndexNow engines which pages exist. No account needed. Only this site's own sitemap URLs.
//   node scripts/indexnow.mjs [--dry]     run after a deploy; the key file must already be live
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const host = readFileSync(join(ROOT, 'CNAME'), 'utf8').trim();
const key = readdirSync(ROOT).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
const keyLocation = `https://${host}/${key}.txt`;
const urlList = [...(await (await fetch(`https://${host}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => new URL(u).host === host);
if (!urlList.length) throw new Error('no URLs in the sitemap');
if (!(await fetch(keyLocation)).ok) throw new Error('the key file is not live yet');
if (process.argv.includes('--dry')) { console.log(urlList.join('\n')); process.exit(0); }
const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation, urlList }) });
console.log(`IndexNow ${res.status}: ${urlList.length} URLs`);
process.exit(res.ok ? 0 : 1);
