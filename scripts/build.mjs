// node scripts/build.mjs: writes /zh/ and /en/ (one language per page), the root page, sitemap.xml and robots.txt.
// Source: this script, styles.mjs and the two bilingual hand-written pages in src/. Never edit zh/ or en/ by hand.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { T, P, nav, sec, sub, note, dots, checks, cards, warns, panel, faq, line, bars, btn, next, page, film, fold, bodymap } from './lib.mjs';
import { buildFind } from './find.mjs';
import { icon } from './icons.mjs';
import { STYLES } from './styles.mjs';
import { emit, finish } from './emit.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LEAD = /<p class="lead" lang="zh-Hans">([\s\S]*?)<\/p>\s*<p class="lead" lang="en">([\s\S]*?)<\/p>/g;
const TICKED = /<li><svg class="tick"[\s\S]*?<\/svg><p><b>([\s\S]*?)<\/b>([\s\S]*?)<\/p><\/li>/g;
const pairs = (t) => t.match(/<span lang="zh-Hans">([\s\S]*?)<\/span><span lang="en">([\s\S]*?)<\/span>/).slice(1);
// the sentence under each picture of a trio moves into one fold below the three
const trio = (html) => html.replace(/<div class="trio[\s\S]*?<\/figure>\s*<\/div>/g, (t) => {
  const zh = [], en = [];
  const short = t.replace(/<\/b>(<span lang="zh-Hans">[\s\S]*?<\/span><span lang="en">[\s\S]*?<\/span>)<\/p>/g, (_, d) => { const [z, e] = pairs(d); zh.push(z); en.push(e); return '</b></p>'; });
  return zh.length ? `${short}\n      <div class="under">${fold(P(zh.join(' '), en.join(' ')))}</div>` : t;
});
const tidy = (html) => trio(html.replace(LEAD, (_, z, e) => fold(P(z, e)))
  .replace(TICKED, (_, b, d) => { const [z, e] = pairs(b); return cards([[z, e, ...pairs(d)]]).replace(/^<ul[^>]*>\s*|\s*<\/ul>$/g, ''); })
  .replace(/<ol class="standards reveal">([\s\S]*?)<\/ol>/g, (_, li) => `<ul class="tiles n-${li.split('class="tile ').length - 1}">${li}</ul>`));
const out = (path, html) => emit(path, tidy(html).replace(/[ \t]+$/gm, ''));
const hero = (kz, ke, hz, he, sz, se, links = '') => `
    <section class="page-hero">
      <p class="kicker mono">${T(kz, ke)}</p>
      <h1 lang="zh-Hans">${hz}</h1>
      <h1 lang="en">${he}</h1>
      ${P(sz, se, 'standfirst')}
      ${links ? `<p class="cta">${links}</p>` : ''}
    </section>`;
const two = (a, b) => `<div class="two">${a}${b}</div>`;

/* ---------- five style pages ---------- */
const ALL = [{ slug: 'fine-line', name: ['细线类', 'Fine line'] }, ...STYLES];
STYLES.forEach((s, i) => {
  const root = '../../';
  const after = ALL[(i + 2) % ALL.length];
  const stage = [['刚纹好', 'Fresh'], ['愈合后', 'Healed'], ['多年后', 'Years later']];
  const body = `
    <p class="crumb mono"><a href="${root}#styles">${T('风格', 'Styles')}</a> / ${String(s.no).padStart(2, '0')}</p>
    <section class="style-hero" data-age-group style="--age-blur:${s.blur[2]}px;--age-op:${s.op[2]}">
      <div>
        <p class="kicker mono">${T(`六大类之${'一二三四五六'[s.no - 1]}`, `Family ${s.no} of 6`)}</p>
        <h1 lang="zh-Hans">${s.name[0]}</h1>
        <h1 lang="en">${s.name[1]}</h1>
        ${P(s.stand[0], s.stand[1], 'standfirst')}
        <dl class="facts">
          <div><dt>${T('耐久度', 'Holds')}</dt><dd>${dots(s.ages)}<br>${T(`三点里${'一两三'[s.ages - 1]}点`, `${s.ages} of 3 dots`)}</dd></div>
          <div><dt>${T('价钱', 'Price')}</dt><dd>${T(...s.price)}</dd></div>
          <div><dt>${T('挑师傅看', 'Look for')}</dt><dd>${T(...s.look)}</dd></div>
        </dl>
      </div>
      <figure class="reveal">
        <div class="chips" role="group" aria-label="Fresh or years later">
          <button type="button" class="chip" data-age="fresh" aria-pressed="true">${T('刚纹好', 'Fresh')}</button>
          <button type="button" class="chip" data-age="aged" aria-pressed="false">${T('几年后', 'Years later')}</button>
        </div>
        <div data-specimen="${s.kind}" data-live="solo"></div>
        <figcaption>${T('示意画，不是真实作品。', 'An illustration, not a real tattoo.')}</figcaption>
      </figure>
    </section>`
    + sec(1, s.q[0], s.q[1], [s.q[2], s.q[3]], `<div class="trio reveal" role="img" aria-label="The same drawing fresh, healed and years later.">${stage.map((n, k) => `
        <figure><div class="aged-spec" data-specimen="${s.kind}" style="--b:${s.blur[k]}px;--o:${s.op[k]}"></div><p><b>${T(...n)}</b>${T(...s.age[k])}</p></figure>`).join('')}
      </div>${note('示意，不是量出来的。快慢因人而异，和部位、日晒、肤质、下针深浅都有关。', 'An illustration, not a measurement. It varies with placement, sun, skin and needle depth.')}`)
    + sec(2, '这一类里有什么', 'What is in this family', null, cards(s.types))
    + sec(3, '纹在哪里合适', 'Where it works', null, bodymap(s.good, s.bad)
      + note('一般倾向，不是定律。你的师傅看过你的皮肤，以师傅说的为准。', 'General tendencies, not rules. Your artist has seen your skin; their word comes first.'))
    + sec(4, '挑师傅，看这四样', 'Four things to check in an artist', null, checks(s.checks)
      + `<details class="rookie"><summary>${icon('sprout')}${T('可以找新人吗？', 'Would a newcomer do?')}</summary>${P(...s.rookie)}<p class="mono"><a href="${root}new-artists/">${T('看新人通道怎么审 →', 'How newcomers are checked →')}</a></p></details>`)
    + sec(5, '常被问到的', 'Often asked', null, faq(s.faq))
    + next(btn(`${root}artists/#${s.slug}`, '找会做这一类的师傅 →', 'Find an artist for this →', true), btn(`${root}#styles`, '← 全部六类', '← All six families'), btn(`${root}styles/${after.slug}/`, `下一类：${after.name[0]} →`, `Next: ${after.name[1]} →`));
  out(`styles/${s.slug}`, page({ root, title: s.title, desc: s.stand, body }));
});

/* ---------- prices ---------- */
{
  const root = '../';
  const sizeFig = `<figure class="reveal"><div class="cover sizes"><svg viewBox="0 0 380 190" role="img" aria-label="A bank card, a 5 cm square, a 10 cm square and a palm, drawn at the same scale.">
        <g class="pop"><rect x="10" y="116" width="85.6" height="54" rx="4" class="z-card"/><text x="52" y="148" class="z-t">A</text></g>
        <g class="pop" style="--i:1"><rect x="112" y="120" width="50" height="50" class="c-skin z-l"/><text x="137" y="150" class="z-t z-d">B</text></g>
        <g class="pop" style="--i:2"><rect x="178" y="70" width="100" height="100" class="c-skin z-l"/><text x="228" y="125" class="z-t z-d">C</text></g>
        <g class="pop" style="--i:3"><rect x="292" y="80" width="80" height="90" rx="22" class="c-skin"/><path d="M302 90 V34 M321 84 V14 M341 84 V18 M360 90 V36" class="z-f"/><text x="332" y="135" class="z-t z-d">D</text></g>
      </svg></div>
      <ul class="legend">
        <li><b>A</b>${T('银行卡，8.6 × 5.4 cm，当比例尺', 'Bank card, 8.6 × 5.4 cm, for scale')}</li>
        <li><b>B</b>${T('5 cm 小图，RM 200–400（估算）', '5 cm piece, RM 200–400 (estimate)')}</li>
        <li><b>C</b>${T('10 cm，RM 600–700（报道，西式传统）', '10 cm, RM 600–700 (reported, Western traditional)')}</li>
        <li><b>D</b>${T('手掌大，RM 600–1,200（估算）', 'Palm-sized, RM 600–1,200 (estimate)')}</li>
      </ul></figure>`;
  const body = hero('价钱', 'Prices', '纹身多少钱？先看懂价钱是怎么来的。', 'What does a tattoo cost? First, how the price is made.',
    '同一张图，换尺寸、部位、师傅，价钱就不同。', 'One design, many prices: size, placement and artist decide.')
    + `<section class="sec film-sec">${film('size', ['同一朵花从 2 厘米放大到手掌大：2 厘米时价钱停在最低消费 RM 200 到 250，5 厘米约 RM 200 到 400，手掌大约 RM 600 到 1,200。', 'One flower grows from 2 cm to palm size. At 2 cm the bill stays at the minimum charge, RM 200 to 250; 5 cm is about RM 200 to 400; palm size about RM 600 to 1,200.'], ['最低消费来自巴生谷公开报道，其他是没有来源的粗估，和下面的表同一组数字。', 'The minimum charge comes from public Klang Valley reports. The rest are rough, unsourced estimates, the same figures as the table below.'])}</section>`
    + sec(1, '目前查到和估的数字', 'What is known so far', null, `<div class="two">${bars([
      ['最低消费', 'Minimum charge', 200, 250, true], ['一小时', 'One hour', 350, 400, true], ['10cm 西式传统', '10 cm, Western traditional', 600, 700, true], ['5cm 以内小图', 'Under 5 cm', 200, 400, false], ['手掌大', 'Palm-sized', 600, 1200, false],
    ], 1200, ['小件，刻度 RM 0 到 1,200。实心是巴生谷公开报道（年份不一，2026-12-21 读取），斜纹是没有来源的粗估。', 'Small pieces, scale RM 0 to 1,200. Solid: public Klang Valley reports (mixed years, read 21 Dec 2026). Hatched: rough estimates with no source.'])}${bars([
      ['半臂', 'Half sleeve', 2500, 6000, false], ['全臂', 'Full sleeve', 6000, 15000, false],
    ], 15000, ['大件，刻度 RM 0 到 15,000。两行都是粗估。槟城、新山、东马还没有数字。', 'Large pieces, scale RM 0 to 15,000. Both are rough estimates. No figures yet for Penang, Johor Bahru or East Malaysia.'])}</div>`)
    + sec(2, '5cm、10cm、手掌大，到底多大', 'How big is 5 cm, 10 cm, palm-sized', ['四样按同一个比例画。拿一张银行卡贴在身上比，就知道自己要多大。', 'All four are drawn to one scale. Hold a bank card against your skin to judge the size you want.'], sizeFig)
    + sec(3, '六样东西决定价钱', 'Six things that set the price', null, cards([
      ['尺寸', 'Size', '越大越久。但小到一个程度就不会再便宜，因为有最低消费。', 'Bigger takes longer. Below a certain size it stops getting cheaper, because of the minimum charge.'],
      ['细节', 'Detail', '同样 10cm，一朵线条花和一张人脸差很多小时。', 'At 10 cm, a line flower and a portrait are hours apart.'],
      ['颜色', 'Colour', '每个颜色都要换针换墨，上色也比走线慢。', 'Each colour means changing ink, and packing colour is slower than line.'],
      ['部位', 'Placement', '肋骨、手指、脖子比较难纹，有些师傅会加价。', 'Ribs, fingers and neck are harder; some artists charge more.'],
      ['定制还是 Flash', 'Custom or flash', '定制多了设计和改稿的时间。现成图稿通常价钱固定。', 'Custom adds design and revisions. Flash is usually a fixed price.'],
      ['师傅的经验', 'The artist', '排期满的老师傅收得高。新人通常低一些，低多少要写清楚原因。', 'Booked-out artists charge more. Newcomers usually charge less, and should say why.'],
    ]) + `<details class="rookie"><summary>${icon('coin')}${T('算一次给你看', 'A worked example')}</summary>${P('报道里的时薪是 RM 350 到 400。一件要三小时的图：3 × 350 = RM 1,050，3 × 400 = RM 1,200。再问设计费和补色算不算在里面，就是你真正要付的数。', 'The reported hourly rate is RM 350 to 400. For a three-hour piece: 3 × 350 = RM 1,050 and 3 × 400 = RM 1,200. Then ask whether design and touch-up are included, and you have the real figure.')}</details>`)
    + sec(4, '比两个价钱之前，先问这四样', 'Four questions before comparing two prices', null, checks([
      ['设计费', 'Design fee', '画稿算不算在内；最后没纹的话收不收。', 'Is the drawing included, and is it charged if you do not go ahead?'],
      ['改稿次数', 'Rounds of changes', '免费改几次，再改怎么算。', 'How many are free, and what a further round costs.'],
      ['补色', 'Touch-up', '愈合后多久之内免费补，哪些情况不包。', 'How long it is free after healing, and what is not covered.'],
      ['订金', 'Deposit', '收多少、抵不抵总价、改期和取消怎么处理。', 'How much, whether it counts towards the total, and what happens if you reschedule or cancel.'],
    ]))
    + sec(5, '预算不够怎么办', 'When the budget is short', null, cards([
      ['先等，不要先砍', 'Wait instead of haggling', '砍下来的钱，多半从时间里省。存多一个月比较划算。', 'A forced discount usually comes out of the time spent. One more month of saving is the better deal.'],
      ['选 Flash', 'Choose flash', '少了设计时间，价钱一开始就清楚。', 'No design time, and the price is clear from the start.'],
      ['分次做', 'Split it', '大件本来就分次，请师傅先排好哪一部分先做。', 'Large work is done in sessions anyway. Ask which part comes first.'],
      ['找过审的新人', 'Try a checked newcomer', '线条简单的小图，新人做得好又比较负担得起。', 'For small, simple line work, a good newcomer can be affordable.'],
    ]) + sub('太便宜的五个警讯', 'Five signs that a price is too low') + warns())
    + next(btn(`${root}first-tattoo/`, '第一次纹身 →', 'Your first tattoo →', true), btn(`${root}new-artists/`, '新人师傅 →', 'New artists →'));
  out('prices', page({ root, title: ['马来西亚纹身价钱：多少钱才合理', 'Tattoo prices in Malaysia: how much in RM'], desc: ['马来西亚纹身大概多少钱：最低消费、时薪、5cm 和 10cm、半臂全臂，以及比价前要问的四件事。', 'What a tattoo costs in Malaysia in ringgit: minimum charge, hourly rate, 5 cm and 10 cm pieces, half and full sleeves, and what to ask before you compare quotes.'], body }));
}

/* ---------- first tattoo ---------- */
{
  const root = '../';
  const body = hero('第一次纹身', 'Your first tattoo', '第一次纹身，从想到纹完要走的六步。', 'Your first tattoo, in six steps.',
    '不用急。前三步想清楚，后面就轻松。', 'Take your time. Get the first three steps right and the rest is easy.')
    + `<section class="sec film-sec">${film('stencil', ['一张图怎么到皮肤上：师傅先画稿，把稿印到皮肤上，再照着印子走线，最后擦干净。', 'How a drawing reaches the skin: the artist draws it, transfers it to the skin, tattoos along the print, then wipes it clean.'], ['示意。', 'A diagram.'])}</section>`
    + sec(1, '六步走完', 'The six steps', null, line([
      ['想', 'Think', '图和意思', 'Image and meaning', '存十张喜欢的图，过一个月再看，还喜欢的留下。', 'Save ten pictures. Look again in a month and keep what you still like.'],
      ['分类', 'Sort', '认出风格', 'Name the style', '对照六大类，知道自己要的是哪一类。', 'Match it to one of the six families.'],
      ['找人', 'Find', '挑师傅', 'Choose an artist', '找专做这一类的，看愈合照。', 'Pick one who specialises in it, and look at healed work.'],
      ['问', 'Ask', '聊清楚', 'Talk it through', '尺寸、部位、价钱、订金、补色，写下来。', 'Size, placement, price, deposit and touch-up, in writing.'],
      ['纹', 'Sit', '当天', 'On the day', '吃饱、睡够，看着针拆封。', 'Eat, sleep well, and watch the needle being unwrapped.'],
      ['护理', 'Heal', '四个星期', 'Four weeks', '照师傅说的做，第 4 周拍愈合照。', 'Follow instructions and take a healed photo in week four.'],
    ], 'Six steps: think, sort, find, ask, sit, heal.'))
    + `<section class="sec film-sec"><h2>${T('为什么挑师傅比挑图重要：针的深浅', 'Why the artist matters more than the design: needle depth')}</h2>${film('depth', ['皮肤剖面：针太浅，颜色跟着表皮脱落；深度刚好，墨留在真皮；太深，墨散开变晕。', 'A cross-section of skin. Too shallow and the ink sheds with the surface; at the right depth it stays in the dermis; too deep and it spreads.'], ['示意，深浅和时间都不按比例。真实结果还看皮肤、部位和师傅的手。', 'A diagram, not to scale in depth or time. Real results also depend on skin, placement and the artist’s hand.'])}</section>`
    + `<section class="sec"><h2>${T('哪里比较痛？', 'Where does it hurt more?')}</h2>${bodymap([['上臂', 'Upper arm', '肉多的地方轻一些。', 'Fleshy areas are easier.'], ['大腿、小腿', 'Thigh, calf', '肉多，比较受得了。', 'Fleshy, and easier to sit through.']], [['肋骨', 'Ribs', '贴着骨头，还跟着呼吸动。', 'Close to bone, and it moves as you breathe.'], ['手肘', 'Elbow', '贴着骨头。', 'Close to bone.'], ['脚背', 'Top of the foot', '贴着骨头。', 'Close to bone.']], ['轻一些', 'Easier'], ['比较痛', 'Hurts more'])}<p class="note" lang="zh-Hans">因人而异，多数人受得了。</p><p class="note" lang="en">It varies, and most people manage.</p></section>`
    + sec(2, '第一条讯息这样发', 'How to write the first message', ['师傅最怕只收到一句「多少钱」。把这几样一次讲完，回复会快很多，价钱也准很多。', 'Artists dread a message that only says “how much?”. Send these together and you get a faster, more accurate answer.'],
      `<div class="copybox"><pre data-copy lang="zh-Hans">你好，我想约一个纹身。
图：（附 1 到 3 张参考图）
风格：细线
尺寸：大概 8cm
部位：左前臂内侧
是不是第一次：是
预算：RM ___
方便的时间：周末下午
想先问：设计费和补色算在内吗？</pre><pre data-copy lang="en">Hi, I would like to book a tattoo.
Reference: (attach 1 to 3 pictures)
Style: fine line
Size: about 8 cm
Placement: inner left forearm
First tattoo: yes
Budget: RM ___
Available: weekend afternoons
Question: are design and touch-up included?</pre><button type="button" class="chip" data-copy-btn>${T('复制', 'Copy')}</button></div>`)
    + sec(3, '当天做和不做', 'On the day', null, two(
      panel('要做', 'Do', '', [['吃正餐，带水和糖', 'Eat a proper meal, bring water and something sweet', '空腹比较容易头晕', 'An empty stomach makes fainting more likely'], ['睡够', 'Sleep well', '累的时候更怕痛', 'Pain feels worse when tired'], ['穿露得出部位的宽松衣服', 'Wear loose clothes that expose the area', '黑色最好，墨会沾到', 'Black is best; ink stains'], ['上针前再看一次稿', 'Check the stencil again', '拼字、方向、位置，这时改不用钱', 'Spelling, direction, position. Changing it now is free']]),
      panel('不要', 'Avoid', '', [['喝酒', 'Alcohol', '前一晚也不要', 'The night before too'], ['晒伤的皮肤去纹', 'Tattooing sunburnt skin', '改期，师傅会理解', 'Reschedule; the artist will understand'], ['带一群朋友', 'Bringing a crowd', '一个就好，先问店里', 'One is enough; ask first'], ['不舒服却不讲', 'Hiding discomfort', '头晕、想休息就说', 'Say so if you feel dizzy or need a break']]))
      + note('怀孕、糖尿病、血液或皮肤疾病、正在吃薄血药，先问医生，也要告诉师傅。', 'If you are pregnant, have diabetes, a blood or skin condition, or take blood thinners, ask a doctor first and tell the artist.'))
    + sec(4, '进店看这四样', 'Four things to see in the studio', null, checks([
      ['新针当面拆', 'New needles, opened in front of you', '墨杯也是一次性的。', 'Ink cups are single-use too.'], ['手套会换', 'Gloves are changed', '摸过手机再回来纹，要换新的。', 'After touching a phone, a new pair goes on.'], ['机器和台面有包膜', 'Machine and table are wrapped', '每位客人换一次。', 'Replaced for every client.'], ['有问必答', 'Questions are welcome', '嫌你问太多的，可以走。', 'If your questions annoy them, you can leave.'],
    ]))
    + sec(5, '常被问到的', 'Often asked', null, faq([
      ['会很痛吗？', 'Does it hurt?', '会，但多数人受得了。肉多的地方轻一些，贴骨头的地方重一些，例如肋骨、脚背、手肘。', 'Yes, though most people manage. Fleshy areas are easier; places close to bone, such as ribs, top of the foot and elbow, are harder.'],
      ['第一次纹多大比较好？', 'How big should a first tattoo be?', '一次做得完的大小，大概一到三小时。', 'Something you can finish in one sitting of about one to three hours.'],
      ['可以找新人纹第一次吗？', 'Can a newcomer do my first one?', '可以，选线条简单的小图，确认卫生过关、有人带。', 'Yes. Choose a small, simple piece, and confirm the hygiene check and who supervises them.'],
      ['找工作会受影响吗？', 'Will it affect jobs?', '有些行业还是会在意。第一次可以选衣服遮得住的位置。', 'Some fields still mind. For a first piece, pick somewhere clothes can cover.'],
    ]))
    + next(btn(`${root}#styles`, '先认风格 →', 'Start with styles →', true), btn(`${root}aftercare/`, '纹后护理 →', 'Aftercare →'));
  out('first-tattoo', page({ root, title: ['第一次纹身要知道的事', 'Your first tattoo in Malaysia: six steps'], desc: ['第一次纹身的六步：选图、认风格、找师傅、问价钱、当天准备、纹后护理。附可以直接复制的询问讯息。', 'Six steps to a first tattoo in Malaysia: design, style, artist, price, the day itself and aftercare. Includes a message you can copy and send.'], body }));
}

/* ---------- aftercare ---------- */
{
  const root = '../';
  const body = hero('纹后护理', 'Aftercare', '刚纹完？照今天是第几天来看。', 'Just tattooed? Find your day.',
    '以师傅交代的为准，这里是一般做法。', 'Your artist’s instructions come first. This is the general practice.')
    + `<section class="sec film-sec">${film('heal', ['二十八天的愈合过程：当天盖着，第 1 到 3 天轻洗薄涂，第 4 到 14 天脱皮发痒，之后表面愈合，颜色由雾变清。', 'Twenty-eight days of healing: covered on the day, washed on days 1 to 3, peeling on days 4 to 14, then healed on the surface as the cloudy look clears.'], ['示意，每个人的快慢不同。第几天做什么以师傅交代的为准。', 'A diagram; everyone heals at a different pace. Your artist’s instructions come first.'])}</section>`
    + sec(1, '四个星期', 'Four weeks', null, line([
      ['当天', 'Day 0', '先盖着', 'Leave it covered', '保护膜照师傅说的时间留着，不要掀开来看。', 'Keep the film on as long as the artist said. Do not lift it to look.'],
      ['第 1–3 天', 'Days 1–3', '轻洗，薄涂', 'Wash and keep it light', '温水、无香料的皂，拍干，薄薄一层护理膏。渗一点墨和透明液体是常见的。', 'Lukewarm water, unscented soap, pat dry, a thin layer of ointment. A little ink and clear fluid is common.'],
      ['第 4–14 天', 'Days 4–14', '脱皮、发痒', 'It peels and itches', '让皮自己掉。痒就轻拍，不要抓。', 'Let the flakes fall. Tap when it itches; do not scratch.'],
      ['第 3–4 周', 'Weeks 3–4', '表面愈合', 'Healed on the surface', '继续保湿，出门防晒，第 4 周拍愈合照。', 'Keep moisturising, use sunscreen, and take the healed photo in week four.'],
    ], 'Four stages of aftercare.'))
    + sec(2, '哪些正常，哪些要看医生', 'What is normal, and what needs a doctor', null, two(
      panel('多半正常', 'Usually normal', '', [['头两三天红、热、有点肿', 'Red, warm and slightly swollen for two or three days', '之后应该一天比一天好', 'It should improve day by day'], ['脱下来的皮有颜色', 'Coloured flakes', '是表皮，不是图掉了', 'That is surface skin, not your tattoo'], ['第 2 周看起来雾雾的', 'Cloudy in week two', '新皮还没长好', 'The new skin is still forming']]),
      panel('去看医生', 'See a doctor', '', [['红肿一直往外扩', 'Redness that keeps spreading', '或出现红色条纹', 'Or red streaks'], ['流脓、有异味', 'Pus or a bad smell', '不要自己挤', 'Do not squeeze it'], ['发烧，或几天后反而更痛', 'Fever, or pain that grows after a few days', '不要等', 'Do not wait']], true)))
    + sec(3, '在马来西亚特别要注意', 'Particular to Malaysia', null, cards([
      ['流汗', 'Sweat', '闷热天汗多，用干净的纸巾轻轻按干，不要让它一直闷着。', 'On humid days, dab sweat away with clean tissue and do not let it stay trapped.'],
      ['太阳', 'Sun', '没愈合前用宽松衣服遮，不要涂防晒。愈合后每次出门都涂。', 'Cover it with loose clothing until healed, not sunscreen. After that, use sunscreen every time.'],
      ['海边和泳池', 'Sea and pool', '没有完全愈合前不下水。计划去海岛，就在回来之后才纹。', 'Stay out of the water until fully healed. If you have an island trip, get tattooed after it.'],
      ['骑摩托', 'Riding', '前臂和手背会晒到、吹到灰，穿一件薄长袖。', 'Forearms and hands catch sun and dust. Wear a thin long sleeve.'],
    ]))
    + sec(4, '常被问到的', 'Often asked', null, faq([
      ['几时可以运动？', 'When can I exercise?', '先停几天，等不再渗液。之后避开会摩擦、拉扯到那个部位的动作。', 'Rest for a few days until it stops weeping, then avoid movements that rub or stretch the area.'],
      ['保护膜里积了黑色的水，要拆吗？', 'Dark fluid under the film: remove it?', '少量常见。积很多、漏出来或边缘掀开，就问师傅，多半要拆掉洗干净。', 'A little is common. If there is a lot, or it leaks or lifts at the edge, ask your artist; it usually needs to come off and be washed.'],
      ['结痂掉了一块颜色怎么办？', 'A scab took some colour with it?', '不要补抹什么。等满四周再看，需要就约补色。', 'Leave it alone. Look again after four weeks and book a touch-up if needed.'],
    ]))
    + next(btn(root, '← 回首页', '← Home'), btn(`${root}first-tattoo/`, '第一次纹身 →', 'Your first tattoo →'));
  out('aftercare', page({ root, title: ['纹身护理：第几天该做什么', 'Tattoo aftercare, day by day'], desc: ['纹身后四个星期怎么护理，哪些反应正常、哪些要看医生，以及马来西亚天气下要注意的流汗、太阳和下水。', 'Four weeks of tattoo aftercare in Malaysian weather: what is normal, when to see a doctor, and how to handle sweat, sun and swimming.'], body }));
}

/* ---------- new artists ---------- */
{
  const root = '../';
  const rows = [
    ['愈合照', 'Healed photos', '10 件，愈合超过 6 周', '10 pieces, healed 6+ weeks', '<b>3 件</b>，愈合超过 6 周', '<b>3 pieces</b>, healed 6+ weeks'],
    ['带价钱的作品', 'Priced pieces', '5 件', '5 pieces', '<b>3 件</b>', '<b>3 pieces</b>'],
    ['工作地点', 'Workplace', '自己的固定工作室', 'Own fixed studio', '<b>驻店或跟师傅都可以</b>，地址可查', '<b>Guest or apprentice is fine</b>, address checkable'],
    ['带你的人', 'Supervision', '不需要', 'Not needed', '<b>写明谁在带</b>，对方要确认', '<b>Named mentor</b>, who confirms it'],
    ['卫生', 'Hygiene', '现场核实', 'Checked on site', '一样，不放宽', 'Same, not relaxed'],
    ['原创', 'Original work', '盗图一次就下架', 'One stolen photo: removed', '一样，不放宽', 'Same, not relaxed'],
    ['书面规则', 'Written rules', '订金、改期、补色', 'Deposit, rescheduling, touch-up', '一样，不放宽', 'Same, not relaxed'],
    ['未满 18 岁不纹', 'No one under 18', '没有例外', 'No exception', '一样，不放宽', 'Same, not relaxed'],
  ];
  const body = hero('给刚入门的纹身师', 'For artists starting out', '手艺好，不该只靠 Insta 被看见。', 'Good work should not depend on Instagram alone.',
    '让正在找纹身的人，按风格和地区找到你。', 'Be found by style and area, by people already looking.',
    btn(`${root}artists/sample/`, '看档案长什么样', 'See a sample profile', true) + btn('#prepare', '现在可以准备什么', 'What to prepare now'))
    + `<section class="sec film-sec">${film('feed', ['左边是动态：新贴文一直来，你的作品往下沉。右边是你自己的一页：客人搜「槟城 细线」「小图 多少钱」就找到它。', 'On a feed, new posts keep arriving and your piece sinks. On a page of your own, people searching for fine line in Penang or small tattoo prices find it.'], ['示意。名录开放、开始有人搜到之后才会这样运作，需要时间累积。', 'A diagram. It works this way once the directory is open and searches start to arrive, which takes time.'])}</section>`
    + sec(1, '只有 Insta，卡在哪里', 'Where Instagram alone gets stuck', null, cards([
      ['要先刷到你', 'They have to scroll past you', '客人不知道你的名字，就很难主动找到你。', 'If they do not know your name, it is hard to look you up.'],
      ['粉丝少，看起来就不可靠', 'Few followers looks like low skill', '客人拿粉丝数当手艺看，但这两件事没有关系。', 'Clients read follower counts as skill. The two are not the same thing.'],
      ['好作品会沉下去', 'Good pieces sink', '三个月前最好的那件，要滑很久才看得到。', 'Your best piece from three months ago takes a lot of scrolling to reach.'],
      ['每次都从头回答', 'You answer from zero each time', '多少钱、在哪里、多大、几时有空，每个人都要私讯问一遍。', 'Price, place, size, dates: every person asks again by message.'],
    ]))
    + sec(2, '多一条路是怎么走的', 'How the second way works', ['Insta 等人刷到你。指南接的是已经想纹、正在找人的客人。', 'Instagram waits for someone to scroll past. The guide meets people who already want a tattoo and are looking.'],
      line([
        ['客人搜', 'They search', '「槟城 细线纹身」', '“fine line tattoo Penang”', '他要的是风格和地区，不知道任何师傅的名字。', 'They want a style and an area. They know no names.'],
        ['读到', 'They read', '风格页', 'A style page', '看懂这一类，知道该看师傅什么。', 'They learn the style and what to look for.'],
        ['看到你', 'They see you', '你的档案', 'Your profile', '作品、价钱、愈合照、谁查过，一页看完。', 'Work, prices, healed photos and checks, on one page.'],
        ['联络你', 'They contact you', 'WhatsApp 或 Insta', 'WhatsApp or Instagram', '直接找你，指南不在中间，也不抽佣。', 'Straight to you. The guide is not in the middle and takes no cut.'],
      ], 'A client searches by style and area, reads a style page, sees the artist profile, then contacts the artist directly.')
      + note('这是设计的路线，不是已经发生的数字。指南刚开始，搜索流量要几个月慢慢累积。', 'This is the intended path, not a result. The guide is new, and search traffic builds over months.'))
    + sec(3, '指南为新人做的六件事', 'Six things the guide does for newcomers', ['师傅名录还没开放，开放之后会这样运作。', 'The directory is not open yet. This is how it will work once it is.'], cards([
      ['一人一页', 'A page of your own', '有自己的网址，可以放进 Insta 简介，也能被搜索引擎收录。', 'Your own link to put in your bio, and one that search engines can index.'],
      ['首页留新人位', 'A newcomer spot on the home page', '轮流出现，每位时间一样长。不能花钱买。', 'Shown in turn, for equal time. It cannot be bought.'],
      ['不显示粉丝数', 'No follower counts', '客人先看作品，不先看名气。', 'Clients see the work before the fame.'],
      ['按作品找人', 'Found by the work', '每件作品标风格、部位、尺寸、价钱，客人从作品点进你的档案。', 'Each piece carries style, placement, size and price, and leads to your profile.'],
      ['帮你留愈合照', 'Healed photos, collected', '客人扫店里的卡，第 4 周收到提醒，拍一张给你。', 'Clients scan a card in the studio and are reminded in week four to send you a photo.'],
      ['写你的故事', 'Your story, told', '一篇短专访：为什么开始、跟谁学、想做什么图。', 'A short feature: why you started, who taught you, what you want to make.'],
    ]))
    + sec(4, '新人通道：件数放宽，安全不放宽', 'The newcomer track: fewer pieces, same safety', ['入行不久，拿不出 10 件愈合作品很正常。所以只放宽数量。', 'Ten healed pieces is a lot when you have just started. So only the quantity is relaxed.'],
      `<div class="tbl"><div class="tr th mono"><span>${T('标准', 'Rule')}</span><span>${T('一般师傅', 'Established')}</span><span>${T('新人', 'Newcomer')}</span></div>${rows.map((r) => `<div class="tr${r[4].includes('<b>') ? ' is-diff' : ''}"><span class="k">${T(r[0], r[1])}</span><span data-l="Established">${T(r[2], r[3])}</span><span>${T(r[4], r[5])}</span></div>`).join('')}</div>`
      + note('档案上会标「新人」，客人一眼就知道。补满 10 件愈合作品、5 件带价作品，标签就拿掉。练习皮上的作品可以放，但要标明，不算件数。', 'The profile is marked “Newcomer” so clients know. Reach ten healed and five priced pieces and the mark comes off. Practice-skin work may be shown if labelled, but does not count.'))
    + sec(5, '客人为什么敢找新人', 'Why a client would choose a newcomer', null, two(
      panel('适合新人的图', 'Good newcomer work', dots(3), [['小型线条、简单花草', 'Small line work, simple botanicals', '一次做得完，好补', 'One sitting, easy to touch up'], ['自己画的 Flash', 'Their own flash', '师傅最熟的图', 'The design they know best'], ['小型 Old school、点刺', 'Small old school or dotwork', '功夫好不好看得出来', 'Skill is easy to see']]),
      panel('先找老师傅', 'Go to an established artist', dots(1), [['遮盖旧纹身', 'Cover-ups', '算错一次就更难救', 'One mistake makes it harder to fix'], ['人像写实', 'Portrait realism', '差一点就不像', 'Slightly off is not them'], ['整臂、整背、神像', 'Sleeves, backs, deities', '要有做完大件的经验', 'Needs experience of finished large work']])))
    + sec(6, '现在就可以准备', 'What to prepare now', ['申请还没开放。先把这几样存好，开放那天就能交，对你的 Insta 也有用。', 'Applications are not open yet. Collect these now; they help your Instagram too.'],
      checks([
        ['3 件愈合照', 'Three healed photos', '自然光、正面、整件入镜、不加滤镜。', 'Natural light, straight on, whole piece, no filter.'],
        ['每件的五个数', 'Five facts per piece', '尺寸、部位、风格、花了几小时、收多少。', 'Size, placement, style, hours, price.'],
        ['三个公开价', 'Three public numbers', '最低消费、时薪或每次、订金规则。', 'Minimum, hourly or session rate, deposit rule.'],
        ['店里的卫生照片', 'Hygiene photos', '针的包装、包膜、手套、丢针的盒子。', 'Needle packs, wrapping, gloves, sharps box.'],
        ['带你的人', 'Your mentor', '名字和店名，先问过他愿不愿意确认。', 'Name and studio, once they agree to confirm.'],
        ['一段自我介绍', 'A short introduction', '三句：几时开始、跟谁学、最想做哪一类。', 'Three lines: when you began, who taught you, what you most want to make.'],
      ]).replace('class="tiles', 'id="prepare" class="tiles')
      + sub('Insta 贴文照这样写，客人少问一轮', 'Write captions like this and save a round of questions')
      + `<div class="copybox"><pre data-copy lang="zh-Hans">细线小花 / Fine line floral
尺寸：8cm
部位：前臂内侧
时间：2 小时
价钱：RM ___
地点：槟城（店名）
状态：愈合 8 周，无滤镜
预约：看主页简介的链接</pre><pre data-copy lang="en">Fine line floral
Size: 8 cm
Placement: inner forearm
Time: 2 hours
Price: RM ___
Where: Penang (studio name)
Status: healed 8 weeks, no filter
Booking: link in bio</pre><button type="button" class="chip" data-copy-btn>${T('复制', 'Copy')}</button></div>`
      + note('Insta 贴文里的网址点不开，只有主页简介和快拍的链接贴纸可以点，所以写「看简介」。', 'Links in Instagram captions are not clickable. Only the bio and story link stickers are, so say “link in bio”.'))
    + sec(7, '你可能想问', 'You may be asking', null, faq([
      ['要收钱吗？', 'Does it cost anything?', '收录不收钱，成交也不抽佣。以后如果有付费的东西，会标明，不会影响新人位和排序。', 'Listing is free and there is no commission. Anything paid in future will be labelled and will not affect the newcomer spot or the order.'],
      ['会带来多少客人？', 'How many clients will it bring?', '现在不能保证。指南刚开始，流量要慢慢累积。它是 Insta 之外的第二条路，不是取代 Insta。', 'We cannot promise a number. The guide is new and traffic takes time. It is a second route beside Instagram, not a replacement.'],
      ['我在家里纹，可以申请吗？', 'I tattoo at home. Can I apply?', '暂时不行。要有查得到的工作地点，也要现场看卫生。可以先找一家店驻店。', 'Not for now. We need a checkable workplace and an on-site hygiene check. Try a guest spot in a studio first.'],
      ['没有师傅带，自学的可以吗？', 'I am self-taught. Is that all right?', '可以谈。要有一家店愿意让你驻店，并确认你的卫生做法。', 'Possibly. A studio must host you and confirm how you handle hygiene.'],
    ]))
    + next(btn(`${root}artists/sample/`, '看档案示例 →', 'See the sample profile →', true), btn(`${root}#standards`, '完整七条标准 →', 'The full seven rules →'));
  out('new-artists', page({ root, title: ['给新人纹身师：Insta 之外多一条路', 'For new tattoo artists: a second way in'], desc: ['给刚入门、有手艺还没有名气的马来西亚纹身师：一人一页、按风格和地区被找到、不看粉丝数、不抽佣。', 'For new tattoo artists in Malaysia with skill but no following: a page of your own, found by style and area, no follower counts and no commission.'], body }));
}

/* ---------- sample profile (invented, noindex) ---------- */
{
  const root = '../../';
  const works = [
    ['fine', '细线小花', 'Fine-line flower', '前臂内侧', 'Inner forearm', '8 cm', '2', 300, true],
    ['hand', '点刺菱形', 'Dotwork diamond', '小腿', 'Calf', '7 cm', '2.5', 375, true],
    ['western', '心形飘带', 'Heart and banner', '上臂', 'Upper arm', '9 cm', '3', 450, true],
    ['black', '小曼陀罗', 'Small mandala', '肩胛', 'Shoulder blade', '9 cm', '3', 450, false],
  ];
  const body = `
    <p class="sample-bar mono">${T('示例档案：师傅、作品、价钱都是编的', 'Sample profile: artist, work and prices are invented')}</p>
    <section class="style-hero profile">
      <div>
        <p class="kicker mono">${T('新人 · 槟城', 'Newcomer · Penang')}</p>
        <h1 lang="zh-Hans">师傅 A</h1>
        <h1 lang="en">Artist A</h1>
        ${P('做了一年多，专心做细线和点刺。喜欢画路边会看到的植物。在一家固定的店驻店，由店里的师傅带。', 'Just over a year in, working on fine line and dotwork. Likes drawing plants seen by the roadside. Based in a fixed studio under its resident artist.', 'standfirst')}
        <p class="cta"><span class="btn is-off">WhatsApp</span><span class="btn is-off">Instagram</span></p>
      </div>
      <dl class="nums reveal">
        <div><dt>${T('最低消费', 'Minimum')}</dt><dd>RM 180</dd></div>
        <div><dt>${T('每小时', 'Per hour')}</dt><dd>RM 150</dd></div>
        <div><dt>${T('订金', 'Deposit')}</dt><dd>RM 50<small>${T('抵总价，提前 3 天可改期', 'Counts towards the total; reschedule up to 3 days before')}</small></dd></div>
      </dl>
    </section>`
    + sec(1, '作品，每件都有价钱', 'Work, each with its price', null, `<ul class="works">${works.map((w) => `
        <li class="reveal"><div data-specimen="${w[0]}"></div><div class="w-b"><h3>${T(w[1], w[2])}</h3><p>${T(`${w[3]} · ${w[5]} · ${w[6]} 小时`, `${w[4]} · ${w[5]} · ${w[6]} hours`)}</p><p class="w-p"><b>RM ${w[7]}</b><span class="tag${w[8] ? '' : ' est'}">${w[8] ? T('有愈合照', 'Healed photo') : T('等愈合照', 'Awaiting healed photo')}</span></p></div></li>`).join('')}
      </ul>`)
    + sec(2, '查过什么', 'What was checked', null, checks([
      ['愈合照 3 件', 'Three healed pieces', '新人通道的要求，已达到。', 'Meets the newcomer requirement.'], ['卫生', 'Hygiene', '现场看过：一次性针、包膜、手套。', 'Seen on site: single-use needles, wrapping, gloves.'], ['有人带', 'Supervised', '驻店的师傅已确认。', 'Confirmed by the resident artist.'], ['原创', 'Original work', '看过草稿和过程照。', 'Sketches and process photos seen.'],
    ]) + `<div class="grad reveal"><p class="mono">${T('离拿掉「新人」标签', 'Until the newcomer mark comes off')}</p>
        <div class="g-row"><span>${T('愈合作品', 'Healed')}</span><i><b style="width:30%"></b></i><span class="mono">3 / 10</span></div>
        <div class="g-row"><span>${T('带价作品', 'Priced')}</span><i><b style="width:80%"></b></i><span class="mono">4 / 5</span></div></div>`)
    + sec(3, '适合找我做，和不适合的', 'Good fit, and not a fit', null, two(
      panel('适合', 'Good fit', dots(3), [['10cm 以内的植物', 'Botanicals under 10 cm', '最熟的题目', 'The subject I know best'], ['点刺小图', 'Small dotwork', '一次做得完', 'Done in one sitting']]),
      panel('现在不接', 'Not yet', dots(1), [['遮盖、人像', 'Cover-ups, portraits', '会介绍店里的师傅', 'I will refer you to the resident artist'], ['手指', 'Fingers', '容易掉，不想你花冤枉钱', 'It drops out, and I would rather not waste your money']])))
    + next(btn(`${root}new-artists/`, '← 新人通道', '← Newcomer track'), btn(`${root}#styles`, '看六类风格 →', 'Six style families →'));
  out('artists/sample', page({ root, title: ['示例档案：师傅 A', 'Sample profile: Artist A'], desc: ['示例档案，内容是编的。', 'A sample profile with invented content.'], noindex: true, body }));
}

/* ---------- content used by the hand-written pages ---------- */
const HOME = {
  layers: [
    ['每位师傅公开三个数', 'Three numbers per artist', '最低消费、时薪或每次收费、订金规则。', 'Minimum charge, hourly or per-session rate, and the deposit rule.'],
    ['作品带价钱', 'Work with prices', '每件作品标尺寸、部位、风格、花了几小时、收了多少。比任何价目表都直观。', 'Each piece shows size, placement, style, hours and what was charged. Clearer than any price list.'],
    ['全马参考范围', 'A range for the country', '由真实作品的价钱算出来，按尺寸、风格、城市显示。样本少就标明少。', 'Worked out from real pieces, shown by size, style and city. A thin sample is marked as thin.'],
  ],
  words: [
    ['Flash', 'Flash', '现成图稿。师傅事先画好的图，照着纹，价钱通常固定。', 'A design the artist drew in advance. Usually a fixed price.'],
    ['Custom', 'Custom', '定制。按你的想法从头设计，通常要订金或设计费。', 'Designed from your idea. Usually needs a deposit or a design fee.'],
    ['Freehand', 'Freehand', '手绘上稿。不用转印，直接在皮肤上画稿再纹。', 'Drawn straight onto the skin, without a stencil, then tattooed.'],
    ['Session', 'Session', '一次。坐下来纹一次的时间，大件要分好几次。', 'One sitting. Large pieces take several.'],
    ['Touch-up', 'Touch-up', '补色。愈合后把掉色、断线的地方补上。', 'Redoing spots that lost ink or broke after healing.'],
    ['Cover-up', 'Cover-up', '遮盖。用新图盖住旧纹身，比空白皮肤难，也更贵。', 'A new design over an old tattoo. Harder than blank skin, and it costs more.'],
    ['愈合照', 'Healed photo', '纹完至少四到六周后拍的，才看得出真实效果。', 'Taken at least four to six weeks later, when the real result shows.'],
    ['Second skin', 'Second skin', '保护膜。纹完贴的透明透气膜，几时拆听师傅的。', 'The clear breathable film put on afterwards. The artist says when it comes off.'],
  ],
};
const FINE = {
  good: [['前臂内侧', 'Inner forearm', '皮肤平、少摩擦', 'Flat skin, little friction'], ['上臂', 'Upper arm', '平时衣服遮着，晒得少', 'Usually covered, so less sun'], ['小腿、大腿外侧', 'Calf, outer thigh', '面积够，图可以放大一点', 'Enough room to size the piece up'], ['肩胛、上背', 'Shoulder blade, upper back', '少晒、少拉扯', 'Little sun, little stretching']],
  bad: [['手指、手掌侧', 'Fingers, side of the hand', '天天洗、天天磨，常要补', 'Washed and rubbed daily; often needs redoing'], ['脚、脚踝内侧', 'Feet, inner ankle', '鞋袜摩擦', 'Rubbed by shoes and socks'], ['手肘、膝盖、关节', 'Elbows, knees, joints', '皮厚又常弯', 'Thick skin that bends constantly'], ['常晒到的地方', 'Skin that is always in the sun', '马来西亚的太阳全年都在，愈合后要防晒', 'The Malaysian sun is year-round; use sunscreen once healed']],
};

/* ---------- the two hand-written pages: sync the nav, then split like the rest ---------- */
for (const [path, root] of [['', './'], ['styles/fine-line', '../../']]) {
  const src = readFileSync(join(ROOT, 'src', path, 'index.html'), 'utf8');
  out(path, src.replace(/\{\{icon:(\w+)\}\}/g, (_, n) => icon(n)).replace('{{warns}}', () => warns()).replace(/\{\{cards:(\w+)\}\}/g, (_, n) => cards(HOME[n])).replace('{{bodymap}}', () => bodymap(FINE.good, FINE.bad)).replace(/(<nav aria-label="Sections">)[\s\S]*?(<\/nav>)/, (_, a, b) => `${a}\n        ${nav(root)}\n      ${b}`));
}
buildFind(out);
finish();
