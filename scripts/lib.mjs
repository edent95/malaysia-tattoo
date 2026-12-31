import { iconFor } from './icons.mjs';
// Shared page shell and small builders. Both languages are always written together.
export const T = (zh, en) => `<span lang="zh-Hans">${zh}</span><span lang="en">${en}</span>`;
export const P = (zh, en, cls = '') => `<p${cls ? ` class="${cls}"` : ''} lang="zh-Hans">${zh}</p>\n<p${cls ? ` class="${cls}"` : ''} lang="en">${en}</p>`;

export const nav = (root) => [
  ['artists/', '找师傅', 'Find an artist'],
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
        ${lead ? fold(P(lead[0], lead[1])) : ''}
      </div>
      ${body}
    </section>`;

export const sub = (zh, en) => `<h3 class="subhead">${T(zh, en)}</h3>`;
export const note = (zh, en) => P(zh, en, 'note');
export const dots = (n) => `<span class="dots" aria-hidden="true">${[1, 2, 3].map((i) => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

// Words are folded away: the picture and the title show, the sentence opens on a tap. It stays in the page for search engines.
export const fold = (body) => `<details class="fold"><summary>${T('说明', 'More')}</summary>${body}</details>`;
const TICK = (i) => `<svg class="tick" viewBox="0 0 26 26" aria-hidden="true"><path pathLength="1" class="draw" style="--i:${i}" d="M7.5 13.5 L11.5 17.5 L19 9"/></svg>`;
export const tile = (mark, title, body) => `<li class="tile reveal"><details><summary>${mark}<h3>${title}</h3></summary><div class="tile-b">${body}</div></details></li>`;
// rows: [titleZh, titleEn, textZh, textEn]
export const cards = (rows, cls = '') => `<ul class="tiles n-${rows.length}${cls}">${rows.map((r, i) => `
        ${tile(iconFor(r[0]) || TICK(i), T(r[0], r[1]), P(r[2], r[3]))}`).join('')}
      </ul>`;
export const checks = (rows) => cards(rows);
export const WARNS = [
  ['价钱低得离谱', 'Far too cheap', '远低于同城其他店的最低消费，又说不出原因。', 'Far below other studios’ minimum, with no reason given.'],
  ['没有愈合照', 'No healed photos', '只有刚纹好的照片，要愈合照拿不出来。', 'Only fresh photos; no healed ones on request.'],
  ['没当面拆针', 'Needles already open', '针和墨杯不是当着你的面拆封。', 'Needles and ink cups are not unwrapped in front of you.'],
  ['没有书面规则', 'Nothing in writing', '订金和补色没有写下来，还催你当天决定。', 'No written deposit or touch-up rule, and pressure to decide today.'],
  ['作品是盗图', 'Stolen pictures', '作品集和别人的图一模一样。', 'A portfolio identical to someone else’s pictures.'],
];
export const warns = () => cards(WARNS, ' is-warn');
export const panel = (zh, en, mark, rows, open = false) => `<div class="panel"><h3><span>${T(zh, en)}</span>${mark}</h3><ul>${rows.map((r) => `
          <li class="reveal">${iconFor(r[0])}${open ? `<div>${T(r[0], r[1])}<small>${T(r[2], r[3])}</small></div>` : `<details><summary>${T(r[0], r[1])}</summary><small>${T(r[2], r[3])}</small></details>`}</li>`).join('')}</ul></div>`;

// Where on the body: two line figures (front, back), a dot where it suits, a cross where it does not.
const AT = { 上臂: [[34, 84, 0]], 前臂: [[24, 122, 0]], 整臂: [[34, 84, 0], [24, 122, 0]], 肩: [[84, 60, 0]], 肩胛: [[47, 74, 1], [73, 74, 1]], 背: [[60, 92, 1]], 大腿: [[72, 152, 0]], 小腿: [[74, 208, 0]], 手肘: [[91, 101, 0]], 关节: [[91, 101, 0], [48, 182, 0]], 膝盖: [[48, 182, 0]], 肋骨: [[47, 96, 0]], 手指: [[100, 144, 0]], 手掌: [[100, 144, 0]], 手背: [[20, 144, 1]], 脚: [[45, 244, 0]], 腰以下: [[50, 152, 1], [70, 152, 1]] };
const spots = (rows) => {
  const out = new Map();
  for (const [zh] of rows) for (const [k, at] of Object.entries(AT)) {
    if (!zh.includes(k) || (k === '背' && /[手脚]背/.test(zh) && !zh.includes('上背')) || (k === '肩' && zh.includes('肩胛') && !zh.includes('、肩'))) continue;
    for (const p of at) out.set(p.join(), p);
  }
  return [...out.values()];
};
const BODY = (x) => { const limbs = 'M42 62L29 100L20 142M78 62L91 100L100 142'; const legs = 'M51 126L48 182L46 236L41 244M69 126L72 182L74 236L79 244'; const torso = 'M41 54Q60 47 79 54L75 92L77 126Q60 134 43 126L45 92Z';
  return `<g transform="translate(${x} 0)"><g class="b-line"><circle cx="60" cy="24" r="14"/><path d="M60 36V52" stroke-width="13"/><path d="${limbs}" stroke-width="16"/><path d="${legs}" stroke-width="21"/><path d="${torso}" stroke-width="5"/></g><g class="b-skin"><circle cx="60" cy="24" r="12"/><path d="M60 34V56" stroke-width="9"/><path d="${limbs}" stroke-width="12"/><path d="${legs}" stroke-width="17"/><path d="${torso}" stroke-width="1"/></g></g>`; };
export const bodymap = (good, bad, gt = ['留得住', 'Holds well'], bt = ['要小心', 'Think twice']) => {
  const g = spots(good), b = spots(bad), px = (p) => p[0] + p[2] * 130;
  const list = (rows, t, cls) => `<div class="panel ${cls}"><h3><span><i class="${cls === 'is-good' ? 'k-dot' : 'k-x'}" aria-hidden="true"></i>${T(t[0], t[1])}</span></h3><ul>${rows.map((r) => `
          <li><details><summary>${T(r[0], r[1])}</summary><small>${T(r[2], r[3])}</small></details></li>`).join('')}</ul></div>`;
  return `<div class="bodymap"><svg class="reveal" viewBox="0 0 250 262" aria-hidden="true">${BODY(0)}${BODY(130)}${g.map((p, i) => `<g class="b-good pop" style="--i:${i}"><circle class="b-ring" cx="${px(p)}" cy="${p[1]}" r="6"/><circle cx="${px(p)}" cy="${p[1]}" r="5"/></g>`).join('')}${b.map((p, i) => `<path pathLength="1" class="b-bad draw" style="--i:${i * 2 + 5}" d="M${px(p) - 5} ${p[1] - 5}l10 10M${px(p) + 5} ${p[1] - 5}l-10 10"/>`).join('')}</svg>${list(good, gt, 'is-good')}${list(bad, bt, 'is-bad')}</div>`;
};
export const faq = (rows) => `<div class="faq">${rows.map((r) => `
        <details><summary>${T(r[0], r[1])}</summary>${P(r[2], r[3])}</details>`).join('')}</div>`;
// stations: [whenZh, whenEn, titleZh, titleEn, textZh, textEn]
export const line = (rows, aria) => `<figure aria-label="${aria}"><ol class="care reveal" style="--n:${rows.length}">${rows.map((r, i) => `
        <li style="--i:${i}"><p class="when mono">${T(r[0], r[1])}</p>${iconFor(r[2])}<details class="step"><summary><h3>${T(r[2], r[3])}</h3></summary><p class="care-text">${T(r[4], r[5])}</p></details></li>`).join('')}</ol></figure>`;
// bars: [zh, en, lo, hi, reported]
export const bars = (rows, max, cap) => {
  const rm = (n) => n.toLocaleString('en-US');
  return `<figure class="reveal" aria-label="${rows.map((r) => `${r[1]}: RM ${rm(r[2])} to ${rm(r[3])} (${r[4] ? 'reported' : 'estimate'})`).join('; ')}"><div class="bars" aria-hidden="true">${rows.map((r, i) => `
        <div class="bar-row"><p class="bar-label">${T(r[0], r[1])}<span class="tag${r[4] ? '' : ' est'}">${r[4] ? T('报道', 'Reported') : T('估算', 'Estimate')}</span></p><div class="bar-track"><span class="bar-fill${r[4] ? '' : ' est'}" style="--i:${i};left:${(r[2] / max * 100).toFixed(2)}%;width:${((r[3] - r[2]) / max * 100).toFixed(2)}%"></span></div><p class="bar-val">RM ${rm(r[2])} – ${rm(r[3])}</p></div>`).join('')}
      </div><figcaption>${T('实心：公开报道。斜纹：粗估。', 'Solid: reported. Hatched: rough estimate.')} ${fold(P(cap[0], cap[1]))}</figcaption></figure>`;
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
