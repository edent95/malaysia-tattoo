// The "find an artist" pages: pick a style, pick an area, see who does it. Data lives in artists.mjs.
import { ARTISTS, CITIES, READ } from './artists.mjs';
import { STYLES } from './styles.mjs';
import { T, P, sec, note, btn, next, page } from './lib.mjs';

const FAM = [{ slug: 'fine-line', kind: 'fine', name: ['细线类', 'Fine line'] }, ...STYLES.map((s) => ({ slug: s.slug, kind: s.kind, name: s.name }))];
const fam = (slug) => FAM.find((f) => f.slug === slug) ?? (() => { throw new Error(`unknown style ${slug}`); })();
// One small mark per style, the same idea as its big drawing: flower, shaded ball, waves, heart, three inks, dots.
const dot = (x, y) => `<circle class="f" cx="${x}" cy="${y}" r="1.7"/>`;
const MARK = {
  'fine-line': '<g stroke-width="1.2"><circle cx="12.0" cy="3.6" r="2.9"/><circle cx="15.8" cy="6.4" r="2.9"/><circle cx="14.4" cy="10.8" r="2.9"/><circle cx="9.6" cy="10.8" r="2.9"/><circle cx="8.2" cy="6.4" r="2.9"/><path d="M12 14v9M12 21c4 0 6-2 6-5-4 0-6 2-6 5"/></g>',
  'black-and-grey': '<circle cx="12" cy="12" r="9"/><path class="f" d="M12 3a9 9 0 0 1 0 18z"/>',
  oriental: '<circle class="r" cx="16.500" cy="6.500" r="3.500"/><path d="M2 21a5 5 0 0 1 10 0 5 5 0 0 1 10 0M4.500 21a2.500 2.500 0 0 1 5 0M14.500 21a2.500 2.500 0 0 1 5 0M7 16a5 5 0 0 1 10 0"/>',
  'western-traditional': '<path class="r" d="M12 21C3 14 2 10 4 6.500 6 3.500 10 4 12 7.500 14 4 18 3.500 20 6.500c2 3.500 1 7.500-8 14.500z"/><path d="M12 21C3 14 2 10 4 6.500 6 3.500 10 4 12 7.500 14 4 18 3.500 20 6.500c2 3.500 1 7.500-8 14.500z"/>',
  colour: '<circle class="r" cx="12" cy="7.500" r="5"/><circle class="g" cx="7" cy="16" r="5"/><circle class="y" cx="17" cy="16" r="5"/>',
  handwork: [[12, 3], [7.5, 7.5], [16.5, 7.5], [3, 12], [12, 12], [21, 12], [7.5, 16.5], [16.5, 16.5], [12, 21]].map((d) => dot(...d)).join(''),
};
const mark = (slug) => { if (!MARK[slug]) throw new Error(`no mark for ${slug}`); return `<svg class="si" viewBox="0 0 24 24" aria-hidden="true">${MARK[slug]}</svg>`; };
const city = (slug) => CITIES.find((c) => c.slug === slug) ?? (() => { throw new Error(`unknown city ${slug}`); })();
const host = (u) => new URL(u).hostname.replace(/^www\./, '');
const ext = (u, label, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${u}" target="_blank" rel="noopener nofollow">${label}</a>`;
const linkName = (u) => /instagram\.com/.test(u) ? 'Instagram' : T('官网', 'Website');

// The page only carries the list; site.js draws the photo in the browser, so a picture that disappears elsewhere never becomes a broken image here.
const shot = (a) => { const f = fam(a.styles[0]);
  const work = (a.work ?? []).map((w) => ({ ...(w.ig ? { ig: w.ig, h: w.h } : { img: w.img, by: host(a.url) }), s: w.styles, zh: w.alt[0], en: w.alt[1], ...(w.flash ? { flash: 1 } : {}) }));
  return `<div class="shot" data-want="${f.slug}" data-work="${JSON.stringify(work).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><div class="in" data-specimen="${f.kind}"></div></div>`; };
const card = (a, root) => `<li class="who" data-city="${a.city}" data-styles="${a.styles.join(' ')}">
          ${shot(a)}
          <div class="who-b">
            <h3>${a.page ? `<a href="${root}artists/${a.page}/">${a.name}</a>` : a.name}</h3>
            <p class="who-at mono">${T(city(a.city).short[0], city(a.city).short[1])}${a.area ? ` · ${a.area}` : ''}</p>
            <p class="who-tags">${a.styles.map((s) => `<a class="tag" href="#${s}" data-tag="${s}">${mark(s)}${T(...fam(s).name)}</a>`).join('')}</p>
            <p class="who-rm">${a.price ? T(...a.price) : `<span class="muted">${T('没查到公开价钱', 'No public price found')}</span>`}</p>
            <p class="who-go">${a.url ? ext(a.url, linkName(a.url), 'btn solid') : ''}${a.page ? btn(`${root}artists/${a.page}/`, '看档案', 'Profile') : ''}</p>
            <details class="fold"><summary>${T('来源', 'Sources')}</summary><p>${T(...a.says)}</p><p>${a.src.map((u) => ext(u, host(u))).join(' · ')}<br>${T(`${READ} 读取${a.dated ? `，资料日期 ${a.dated}` : ''}`, `Read ${READ}${a.dated ? `; source dated ${a.dated}` : ''}`)}</p></details>
          </div>
        </li>`;
const list = (rows, root) => `<ul class="whos">${rows.map((a) => card(a, root)).join('')}</ul>`;
const UNCHECKED = `<p class="sample-bar">${T('整理自公开资料。我们还没逐家查过七条标准，联系前请自己看愈合照和卫生。', 'Collected from public pages. We have not checked these against our seven rules yet. Look at healed photos and hygiene yourself first.')}</p>`;
const crumb = (root, last) => `<p class="crumb mono"><a href="${root}artists/">${T('找师傅', 'Find an artist')}</a> / ${last}</p>`;
const head = (h, s) => `<section class="find-head"><h1 lang="zh-Hans">${h[0]}</h1><h1 lang="en">${h[1]}</h1>${P(s[0], s[1], 'standfirst')}</section>`;

// These pages show real work, so the usual "drawings only" footer line would be wrong here.
const FOOT = [['图是示意画，不是真实作品。', '作品照片来自各店官网和 Instagram，版权归原作者；要更正或拿掉，联络我们。'], ['The drawings are illustrations, not real tattoos.', 'Photos of work come from each studio’s site or Instagram and belong to their makers; ask us to correct or remove any.']];
export const buildFind = (send) => {
  const out = (path, html) => send(path, FOOT.reduce((h, [a, b]) => { if (!h.includes(a)) throw new Error('footer text changed'); return h.replace(a, b); }, html));
  /* ---------- style -> area -> artist ---------- */
  {
    const root = '../';
    const body = head(['想纹哪一种？', 'Which style do you want?'], ['点风格，再点地区。', 'Pick a style, then an area.'])
      + `<div class="find" data-find>
      <div class="pick-style" role="group" aria-label="Style">${FAM.map((f) => `
        <button type="button" id="${f.slug}" data-style="${f.slug}" aria-pressed="false"><span class="in" data-specimen="${f.kind}"></span><b>${T(...f.name)}</b></button>`).join('')}
      </div>
      <div class="chips pick-city" role="group" aria-label="Area">
        <button type="button" class="chip" data-area="" aria-pressed="true">${T('全部地区', 'All areas')}</button>${CITIES.map((c) => `
        <button type="button" class="chip" data-area="${c.slug}" aria-pressed="false">${T(...c.short)}</button>`).join('')}
        <button type="button" class="chip is-clear" data-clear hidden>${T('重新选', 'Start over')}</button>
      </div>
      <p class="find-n" role="status"><b data-n>${ARTISTS.length}</b> ${T('家', 'listed')}</p>
      ${UNCHECKED}
      ${list(ARTISTS, root)}
      <div class="find-none" hidden>${P('这个组合还没找到查得到来源的师傅。', 'No artist with a checkable source for this pair yet.')}<button type="button" class="btn" data-any>${T('看其他地区', 'See other areas')}</button></div>
      </div>`
      + next(...CITIES.map((c) => btn(`${root}artists/${c.slug}/`, `${c.short[0]}名单 →`, `${c.short[1]} list →`)), btn(`${root}new-artists/`, '我是师傅，想加入 →', 'I am an artist →'));
    out('artists', page({ root, title: ['按风格找马来西亚纹身师傅', 'Find a tattoo artist in Malaysia by style'], desc: ['先选风格，再选吉隆坡或槟城，看哪些纹身师傅和店做这一种。每一家都附公开来源。', 'Pick a tattoo style, then Kuala Lumpur or Penang, and see which artists and studios do it. Every listing links to its public source.'], body }));
  }
  /* ---------- one page per area ---------- */
  for (const c of CITIES) {
    const root = '../../', here = ARTISTS.filter((a) => a.city === c.slug);
    if (here.length < 3) { console.warn(`skipped artists/${c.slug}: only ${here.length} listed, needs 3`); continue; }
    const groups = FAM.map((f) => [f, here.filter((a) => a.styles.includes(f.slug))]).filter(([, r]) => r.length);
    const body = crumb(root, T(...c.short)) + head([`${c.short[0]}纹身：谁做哪一种`, `Tattoo artists in ${c.short[1]}, by style`], [`${here.length} 家，${groups.length} 类风格。`, `${here.length} listed, ${groups.length} style families.`])
      + `<nav class="jump" aria-label="Styles">${groups.map(([f, r]) => `<a class="chip" href="#${f.slug}">${mark(f.slug)}${T(...f.name)} ${r.length}</a>`).join('')}</nav>${UNCHECKED}`
      + groups.map(([f, r], i) => `
    <section class="sec" id="${f.slug}"><div class="sec-head"><p class="sec-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p><h2>${T(...f.name)}</h2></div>
      ${list(r.map((a) => ({ ...a, styles: [f.slug, ...a.styles.filter((s) => s !== f.slug)] })), root)}
      <p class="more"><a href="${root}styles/${f.slug}/">${T(`先看懂${f.name[0]} →`, `Understand ${f.name[1].toLowerCase()} first →`)}</a></p></section>`).join('')
      + next(btn(`${root}artists/`, '← 按风格找', '← Find by style'), btn(`${root}prices/`, '价钱怎么算 →', 'How prices work →'));
    out(`artists/${c.slug}`, page({ root, title: [`${c.short[0]}纹身师傅和店：按风格找`, `Tattoo artists in ${c.slug === 'penang' ? 'Penang' : 'Kuala Lumpur'} by style`], desc: [`${c.name[0]}的纹身师傅和店，按细线、黑灰、东方、彩色等风格分好，附地区、公开价钱和来源。`, `Tattoo artists and studios in ${c.name[1].replace('&', 'and')}, grouped by style, with area, published prices and sources.`], body }));
  }
  /* ---------- profile mockup: real public facts, and blanks that name the question that fills them ---------- */
  {
    const root = '../../';
    const ask = (n, zh, en) => `<span class="blank">${T(zh, en)}<small>${T(`问卷第 ${n} 题`, `Question ${n}`)}</small></span>`;
    const work = [['peony-leg', '牡丹', 'Peonies', '腿', 'Leg'], ['tulip-arm', '水墨郁金香', 'Ink-wash tulip', '手臂', 'Arm'], ['brush-arm', '抽象笔触', 'Abstract brushwork', '手臂', 'Arm'], ['enso-shoulder', '圆相', 'Ensō', '肩', 'Shoulder']];
    const body = `
    <p class="sample-bar">${T('样板：黑字来自 nick.tattoo，虚线格等 Nick 回答问卷', 'Mockup: plain text is from nick.tattoo; dashed boxes wait for Nick’s answers')}</p>
    ${crumb(root, 'Nick')}
    <section class="style-hero profile"><div>
        <p class="kicker mono">${T('吉隆坡 · Pandan Perdana', 'Kuala Lumpur · Pandan Perdana')}</p>
        <h1>Nick Tattoo Studio</h1>
        ${P('细线、花卉与 Brushwork，也做 Freehand。私人工作室，先预约。', 'Fine line, floral and brushwork, also freehand. Private studio, by appointment.', 'standfirst')}
        <p class="who-tags"><a class="tag" href="${root}artists/#fine-line">${mark('fine-line')}${T('细线类', 'Fine line')}</a><a class="tag" href="${root}artists/#oriental">${mark('oriental')}${T('东方类', 'Oriental')}</a>${ask(26, '还有别的？', 'Any other?')}</p>
        <p class="cta"><a class="btn solid" href="https://www.instagram.com/nick.ink_/" target="_blank" rel="noopener">Instagram</a>${ask(3, 'WhatsApp？', 'WhatsApp?')}</p>
      </div>
      <dl class="nums">
        <div><dt>${T('最低消费', 'Minimum')}</dt><dd>${ask(6, 'RM ？', 'RM ?')}</dd></div>
        <div><dt>${T('怎么算钱', 'Rate')}</dt><dd>${ask(7, 'RM ？', 'RM ?')}</dd></div>
        <div><dt>${T('订金和补色', 'Deposit, touch-up')}</dt><dd>${ask(9, '规则？', 'Rules?')}</dd></div>
        <div><dt>${T('几时开', 'Hours')}</dt><dd>${ask(4, '时间？', 'Hours?')}</dd></div>
      </dl></section>`
      + sec(1, '作品，每件都有价钱', 'Work, each with its price', null, `<ul class="works">${work.map((w) => `
        <li><img src="https://nick.tattoo/assets/work/${w[0]}.jpg" alt="${w[2]}" loading="lazy" width="300" height="375"><div class="w-b"><h3>${T(w[1], w[2])}</h3><p>${T(w[3], w[4])}</p>${ask(28, '尺寸、价钱？', 'Size, price?')}</div></li>`).join('')}
      </ul>`)
      + sec(2, '愈合之后', 'Once healed', null, `<div class="two">${ask(15, '愈合照？', 'Healed photos?')}${ask(17, '细线几年后会怎样？', 'How does fine line age?')}</div>`)
      + sec(3, '适合找 Nick 的，和不适合的', 'Good fit, and not a fit', null, `<div class="two">${ask(12, '最想接的图？', 'Wants more of?')}${ask(12, '不接的图？', 'Does not take?')}</div>`)
      + next(btn(`${root}artists/`, '← 按风格找', '← Find by style'), btn(`${root}artists/kuala-lumpur/`, '吉隆坡名单 →', 'KL list →'));
    out('artists/nick', page({ root, title: ['样板：Nick Tattoo Studio', 'Mockup: Nick Tattoo Studio'], desc: ['师傅档案的样板，还有空格等本人回答。', 'A profile mockup with blanks still to be answered.'], noindex: true, body }));
  }
};
