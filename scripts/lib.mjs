import { iconFor } from './icons.mjs';
// Shared page shell and small builders. Both languages are always written together.
export const T = (zh, en) => `<span lang="zh-Hans">${zh}</span><span lang="en">${en}</span>`;
export const P = (zh, en, cls = '') => `<p${cls ? ` class="${cls}"` : ''} lang="zh-Hans">${zh}</p>\n<p${cls ? ` class="${cls}"` : ''} lang="en">${en}</p>`;

export const nav = (root) => [
  ['new-artists/', '新人师傅', 'New artists'],
  ['#styles', '风格', 'Styles'],
  ['prices/', '价钱', 'Prices'],
  ['first-tattoo/', '第一次', 'First time'],
  ['aftercare/', '护理', 'Aftercare'],
  ['#standards', '标准', 'Standards'],
].map(([href, zh, en]) => `<a href="${root === './' ? '' : root}${href}">${T(zh, en)}</a>`).join('\n        ');

export const sec = (no, zh, en, lead, body, id = '') => `
    <section class="sec"${id ? ` id="${id}"` : ''}>
      <div class="sec-head">
        <p class="sec-no" aria-hidden="true">${String(no).padStart(2, '0')}</p>
        <h2>${T(zh, en)}</h2>
        ${lead ? P(lead[0], lead[1], 'lead') : ''}
      </div>
      ${body}
    </section>`;

export const sub = (zh, en) => `<h3 class="subhead">${T(zh, en)}</h3>`;
export const note = (zh, en) => P(zh, en, 'note');
export const dots = (n) => `<span class="dots" aria-hidden="true">${[1, 2, 3].map((i) => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

// rows: [titleZh, titleEn, textZh, textEn]
export const checks = (rows) => `<ol class="standards reveal">${rows.map((r, i) => `
        <li><svg class="tick" viewBox="0 0 26 26" aria-hidden="true"><path pathLength="1" class="draw" style="--i:${i}" d="M7.5 13.5 L11.5 17.5 L19 9"/></svg><p><b>${T(r[0], r[1])}</b>${T(r[2], r[3])}</p></li>`).join('')}
      </ol>`;
export const cards = (rows) => `<ul class="cards${rows.length === 4 ? ' is-4' : ''}">${rows.map((r, i) => `
        <li class="reveal">${iconFor(r[0]) || `<span class="mono muted">${String(i + 1).padStart(2, '0')}</span>`}<h3>${T(r[0], r[1])}</h3><p>${T(r[2], r[3])}</p></li>`).join('')}
      </ul>`;
export const warns = (rows) => `<ul class="warns">${rows.map((r) => `<li><span>${T(r[0], r[1])}</span></li>`).join('')}</ul>`;
export const panel = (zh, en, mark, rows) => `<div class="panel"><h3><span>${T(zh, en)}</span>${mark}</h3><ul>${rows.map((r) => `
          <li>${T(r[0], r[1])}<small>${T(r[2], r[3])}</small></li>`).join('')}</ul></div>`;
export const faq = (rows) => `<div class="faq">${rows.map((r) => `
        <details><summary>${T(r[0], r[1])}</summary>${P(r[2], r[3])}</details>`).join('')}</div>`;
// stations: [whenZh, whenEn, titleZh, titleEn, textZh, textEn]
export const line = (rows, aria) => `<figure aria-label="${aria}"><ol class="care reveal" style="--n:${rows.length}">${rows.map((r, i) => `
        <li style="--i:${i}"><p class="when mono">${T(r[0], r[1])}</p>${iconFor(r[2])}<h3>${T(r[2], r[3])}</h3><p class="care-text">${T(r[4], r[5])}</p></li>`).join('')}</ol></figure>`;
// bars: [zh, en, lo, hi, reported]
export const bars = (rows, max, cap) => {
  const rm = (n) => n.toLocaleString('en-US');
  return `<figure class="reveal" aria-label="${rows.map((r) => `${r[1]}: RM ${rm(r[2])} to ${rm(r[3])} (${r[4] ? 'reported' : 'estimate'})`).join('; ')}"><div class="bars" aria-hidden="true">${rows.map((r, i) => `
        <div class="bar-row"><p class="bar-label">${T(r[0], r[1])}<span class="tag${r[4] ? '' : ' est'}">${r[4] ? T('报道', 'Reported') : T('估算', 'Estimate')}</span></p><div class="bar-track"><span class="bar-fill${r[4] ? '' : ' est'}" style="--i:${i};left:${(r[2] / max * 100).toFixed(2)}%;width:${((r[3] - r[2]) / max * 100).toFixed(2)}%"></span></div><p class="bar-val">RM ${rm(r[2])} – ${rm(r[3])}</p></div>`).join('')}
      </div><figcaption>${T(cap[0], cap[1])}</figcaption></figure>`;
};
// a film drawn by assets/films.js: [what it shows, for screen readers], [caption]
export const film = (kind, says, cap) => `<figure class="film"><div class="film-box" data-film="${kind}"></div><p class="sr">${T(says[0], says[1])}</p><figcaption>${T(cap[0], cap[1])}</figcaption></figure>`;
export const btn = (href, zh, en, solid) => `<a class="btn${solid ? ' solid' : ''}" href="${href}">${T(zh, en)}</a>`;
export const next = (...links) => `<p class="next">${links.join('\n      ')}</p>`;

export const page = ({ root, title, desc, noindex, body }) => `<!doctype html>
<html lang="zh-Hans" data-lang="zh">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title[0]} · 马来西亚纹身指南</title>
<meta name="title-zh" content="${title[0]} · 马来西亚纹身指南">
<meta name="title-en" content="${title[1]} · Malaysia Tattoo Guide">
<meta name="desc-zh" content="${desc[0]}">
<meta name="desc-en" content="${desc[1]}">${noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#f2ecdf" media="(prefers-color-scheme:light)">
<meta name="theme-color" content="#0e0e0e" media="(prefers-color-scheme:dark)">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500&family=IBM+Plex+Mono:wght@400&family=Noto+Serif+SC:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/site.css">
</head>
<body>
<a class="skip" href="#main">${T('跳到正文', 'Skip to content')}</a>
<div class="wrap">
  <div class="strip mono">
    <div class="strip-l">
      <span>Vol. 01 · 2026</span>
      <nav aria-label="Sections">
        ${nav(root)}
      </nav>
    </div>
    <div class="lang" role="group" aria-label="Language">
      <button type="button" data-set="zh">中</button><button type="button" data-set="en">EN</button>
    </div>
  </div>
  <header class="mast small">
    <p class="mast-title"><a href="${root}" aria-label="Malaysia Tattoo Guide, home"><span>Malaysia </span><span>Tattoo Guide</span></a></p>
  </header>
  <main id="main">
${body}
  </main>
  <footer>
    <div class="foot">
      <div>
        <h3>${T('关于这一页', 'About this page')}</h3>
        ${P('写的是一般倾向和一般做法，不是量出来的数，也不是医疗建议。图是示意画，不是真实作品。发现写错了，欢迎指正。', 'This page describes general tendencies and common practice. It is not measurement and not medical advice. The drawings are illustrations, not real tattoos. Corrections are welcome.')}
        ${P('本站用 Google Analytics 统计浏览次数和联系按钮的点击，不收集姓名或电话。', 'This site uses Google Analytics to count visits and taps on contact buttons. It does not collect names or phone numbers.')}
        <p class="mono"><a href="https://nick.tattoo">nick.tattoo</a></p>
      </div>
      <div>
        <h3>${T('价钱数字的来源', 'Sources for the price figures')}</h3>
        <ul>
          <li><a href="https://says.com/my/lifestyle/tattoo-artists-unique-designs-klang-valley" target="_blank" rel="noreferrer">SAYS: tattoo artists in the Klang Valley</a></li>
          <li><a href="https://shopee.com.my/blog/tattoo-shop-kuala-lumpur-kl/" target="_blank" rel="noreferrer">Shopee Blog: tattoo studios in the Klang Valley</a></li>
        </ul>
      </div>
    </div>
  </footer>
</div>
<script src="${root}assets/site.js"></script>
<script src="${root}assets/films.js" defer></script>
</body>
</html>
`;
