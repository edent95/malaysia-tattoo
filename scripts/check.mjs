// Run after build. Catches what fails silently: broken links and anchors, leftover text in the other language,
// duplicate titles or descriptions, invalid structured data, and a changed domain binding.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
const walk = (d) => readdirSync(join(ROOT, d)).flatMap((n) => statSync(join(ROOT, d, n)).isDirectory() ? walk(`${d}/${n}`) : [`${d}/${n}`]);
const pages = [...walk('zh'), ...walk('en')];
const ids = Object.fromEntries(pages.map((f) => [`/${f.replace('index.html', '')}`, new Set([...read(f).matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))]));
const bad = [], seen = new Map();
let links = 0;
for (const f of [...pages, 'index.html', '404.html']) {
  const s = read(f), lang = f.slice(0, 2), base = `/${f.replace(/[^/]*$/, '')}`;
  if (pages.includes(f)) {
    const body = s.slice(s.indexOf('<body'));
    if (new RegExp(`<(?!a )[a-z0-9]+[^>]* lang="${lang === 'zh' ? 'en' : 'zh-Hans'}"`).test(body)) bad.push(`${f}: text in the other language`);
    if (lang === 'en' && /[㐀-鿿]/.test(body.replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, '').replace('中', ''))) bad.push(`${f}: Chinese text on an English page`);
    if ((s.match(/<h1/g) || []).length !== 1) bad.push(`${f}: needs exactly one h1`);
    for (const re of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/]) {
      const v = s.match(re)?.[1];
      if (!v || seen.has(v)) bad.push(`${f}: missing or duplicate title/description (${seen.get(v)})`);
      seen.set(v, f);
    }
    for (const m of s.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(m[1]);
  }
  for (const [, href] of s.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    links++;
    const [path, anchor] = href.split('#');
    const target = path ? posix.resolve(base, path) + (path.endsWith('/') && path !== '/' ? '/' : '') : base;
    if (path && !existsSync(join(ROOT, target, target.endsWith('/') ? 'index.html' : ''))) bad.push(`${f}: ${href} does not exist`);
    else if (anchor && ids[target] && !ids[target].has(anchor)) bad.push(`${f}: ${href} has no such anchor`);
  }
}
if (read('CNAME').trim() !== 'malaysia.nick.tattoo') bad.push('CNAME changed');
// files that must stay: deleting them loses the search-engine verification without any error
const root = readdirSync(ROOT);
if (!root.some((f) => /^google[0-9a-f]+\.html$/.test(f))) bad.push('Google verification file is missing');
if (!root.some((f) => /^[0-9a-f]{32}\.txt$/.test(f))) bad.push('IndexNow key file is missing');
for (const f of ['index.html', 'zh/index.html', 'en/index.html']) if (!read(f).includes('msvalidate.01')) bad.push(`${f}: Bing verification tag is missing`);
// everything else in the root is a working file and must not be published
const PUBLIC = /^(zh|en|assets|nick-form|index\.html|404\.html|sitemap\.xml|robots\.txt|CNAME|favicon\.svg|google[0-9a-f]+\.html|[0-9a-f]{32}\.txt)$/;
const hidden = new Set([...read('_config.yml').matchAll(/^\s+- (\S+)\s*$/gm)].map((m) => m[1]));
for (const f of root) if (!f.startsWith('.') && f !== '_config.yml' && f !== 'node_modules' && !PUBLIC.test(f) && !hidden.has(f)) bad.push(`${f} would be published: add it to exclude in _config.yml`);
if (!read('zh/artists/sample/index.html').includes('content="noindex"')) bad.push('the invented sample profile must stay noindex');

if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`ok: ${pages.length} pages, ${links} links`);
