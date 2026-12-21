// Icons drawn by code on a 48 grid: ink lines plus one red part. The red part makes one small move that explains the word.
// name: [ink paths, red paths, move]. Moves are in site.css (.ic-*); they run a few times, then rest.
const o = (x, y, r) => `M${x + r} ${y}a${r} ${r} 0 1 0 ${-2 * r} 0a${r} ${r} 0 1 0 ${2 * r} 0`;
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const person = (x, y) => [o(x, y, 5), `M${x - 9} ${y + 19}c0-7 4-11 9-11s9 4 9 11`];
const ICONS = {
  size: [[box(6, 28, 14, 14), 'M6 20V6h36v36H28'], ['M22 26L36 12M27 12h9v9'], 'grow'],
  detail: [[o(20, 20, 13), 'M30 30l12 12'], ['M20 12v16M12 20h16M14.5 14.5l11 11M25.5 14.5l-11 11'], 'spin'],
  colour: [['M24 6C13 6 5 14 5 24s8 18 18 18c4 0 5-3 3-6s0-6 4-6h6c4 0 7-3 7-7C43 13 34 6 24 6z', o(15, 20, 2.4), o(24, 14, 2.4)], [o(33, 18, 3)], 'pulse'],
  body: [['M14 6c2 10-4 14-3 22 1 6 4 8 4 14M34 6c-2 10 4 14 3 22-1 6-4 8-4 14'], [o(24, 24, 4), 'M24 12v4M24 32v4M12 24h4M32 24h4'], 'pulse'],
  pencil: [['M8 40l3-10L32 9l7 7-21 21z', 'M27 14l7 7'], ['M22 42h20'], 'write'],
  medal: [[o(24, 18, 12), 'M16 28l-3 14 11-6 11 6-3-14'], ['M24 11l2.2 4.6 5 .7-3.6 3.5.9 5L24 22.400l-4.500 2.400.9-5-3.600-3.500 5-.7z'], 'pulse'],
  wait: [['M12 6h24M12 42h24M15 6c0 10 9 12 9 18s-9 8-9 18M33 6c0 10-9 12-9 18s9 8 9 18'], ['M24 22v14M19 38h10'], 'fall'],
  flash: [[box(7, 7, 34, 34), 'M24 7v34M7 24h34'], ['M32.500 36.500c-7-5-5-9-2.500-9 1.500 0 2.500 1.500 2.500 1.500s1-1.500 2.500-1.500c2.500 0 4.500 4-2.500 9z'], 'pulse'],
  split: [[box(6, 30, 10, 12), box(19, 20, 10, 22)], [box(32, 8, 10, 34)], 'rise'],
  sprout: [['M24 42V22', 'M10 42h28'], ['M24 24C12 24 10 16 10 10c10 0 14 6 14 14zM24 20c0-8 6-12 14-12 0 8-5 12-14 12z'], 'swing'],
  drop: [['M20 8C14 18 9 23 9 30a11 11 0 0 0 22 0C31 23 26 18 20 8z'], ['M37 8c-2 4-4 6-4 8.500a4 4 0 0 0 8 0C41 14 39 12 37 8z'], 'fall'],
  sun: [[o(24, 24, 9)], ['M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4'], 'spin'],
  sea: [['M4 30c5-6 9-6 13 0s9 6 13 0 9-6 14 0', 'M4 40c5-6 9-6 13 0s9 6 13 0 9-6 14 0'], ['M12 8l22 14M34 8L12 22'], 'pulse'],
  bike: [[o(11, 36, 6), o(38, 36, 6), 'M17 36h13c0-7 2-10 5-12L30 9h-6', 'M6 28c0-5 3-8 8-8h12v8h6M9 16h14M35 24l3 6'], ['M2 10h11M0 22h5'], 'dash'],
  scroll: [['M14 5h20v38H14z', 'M21 39h6'], ['M24 30V14M18 20l6-6 6 6'], 'up'],
  crowd: [[...person(17, 12), 'M6 42h36'], ['M31 20h11'], 'pulse'],
  sink: [[box(9, 5, 30, 8), box(9, 17, 30, 8)], ['M24 29v13M18 36l6 6 6-6'], 'down'],
  repeat: [['M6 9h26v18H18l-7 7v-7H6z'], ['M40 18c4 12-4 22-16 22M29 34l-6 6 6 5'], 'swing'],
  think: [[box(6, 12, 22, 28), 'M14 12V7h24v28h-10'], ['M17 32c-7-5-5-9-2.500-9 1.500 0 2.500 1.500 2.500 1.500s1-1.500 2.500-1.500c2.500 0 4.500 4-2.500 9z'], 'pulse'],
  sort: [[box(6, 10, 10, 10), box(19, 10, 10, 10), box(32, 10, 10, 10), box(6, 28, 10, 10), box(32, 28, 10, 10)], [box(19, 28, 10, 10)], 'pulse'],
  find: [[o(20, 20, 13), 'M30 30l12 12'], [o(20, 17, 3.500), 'M13.500 27c1-4 3-5 6.500-5s5.500 1 6.500 5'], 'pulse'],
  ask: [['M5 8h28v20H18l-7 7v-7H5z', 'M38 18h5v18h-5v6l-7-6H20'], ['M12 15h14M12 21h9'], 'write'],
  needle: [['M20 6h8v18l-2 8h-4l-2-8zM20 12h8M20 18h8', 'M6 42h13M29 42h13'], ['M24 32v9'], 'tap'],
  weeks: [[box(6, 10, 36, 32), 'M6 19h36M15 5v9M33 5v9'], ['M15 31l6 6 12-12'], 'write'],
  cover: [['M9 27L27 9a8.500 8.500 0 0 1 12 12L21 39A8.500 8.500 0 0 1 9 27z', 'M15 21l12 12M21 15l12 12'], ['M24 20v.1M20 24v.1M28 24v.1M24 28v.1'], 'pulse'],
  wash: [['M8 14h20a6 6 0 0 1 6 6v3h-9v-2H8z', 'M16 14V7M10 7h12'], ['M29.500 28c-3 5-4 6-4 8.500a4 4 0 0 0 8 0c0-2.500-1-3.500-4-8.500z'], 'fall'],
  peel: [['M6 16h22M6 16v24h36V28', 'M13 24h10M13 32h20'], ['M28 16l14 12c-2-9-6-13-14-12zM28 16c5 3 5 7 14 12'], 'swing'],
  healed: [['M24 5l16 6v12c0 10-7 16-16 20C15 39 8 33 8 23V11z'], ['M16 24l6 6 11-12'], 'write'],
  page: [[box(9, 5, 30, 38), 'M15 31h18M15 37h12'], [box(15, 11, 18, 13)], 'pulse'],
  turn: [[box(16, 16, 16, 16)], ['M40 20A17 17 0 0 0 10 14M10 6v8h8M8 28a17 17 0 0 0 30 6M38 42v-8h-8'], 'spin'],
  hide: [['M4 24c6-9 13-13 20-13s14 4 20 13c-6 9-13 13-20 13S10 33 4 24z', o(24, 24, 5)], ['M8 42L40 6'], 'write'],
  tag: [['M6 8h17l19 19-16 16L7 24z', o(14.500, 16, 2.500)], ['M21 26l7 7M26 21l7 7'], 'write'],
  camera: [['M5 14h9l4-6h12l4 6h9v26H5z', o(24, 26, 8)], [o(24, 26, 3)], 'pulse'],
  story: [['M24 12C18 7 11 7 5 9v30c6-2 13-2 19 3 6-5 13-5 19-3V9c-6-2-13-2-19 3zM24 12v30'], ['M11 17c3-.6 5 0 7 1M11 24c3-.6 5 0 7 1M30 18c2-1 4-1.600 7-1M30 25c2-1 4-1.600 7-1'], 'write'],
  five: [['M6 14h36v20H6z'], ['M12 14v8M18 14v5M24 14v8M30 14v5M36 14v8'], 'rise'],
  coin: [[o(24, 24, 20)], ['M12 31V17h4.5a3.6 3.6 0 0 1 0 7.200H12M16.500 24.200L21 31M26 31V17l5 8 5-8v14'], 'pulse'],
  glove: [['M15 42V28l-6-8c-1.500-3 2-5 4-2.500l4 4.500V9c0-4 5-4 5 0v9V6c0-4 5-4 5 0v12V8c0-4 5-4 5 0v11-7c0-4 5-4 5 0v17c0 5-3 6-3 13z'], ['M13 38h22'], 'pulse'],
  mentor: [person(14, 14), person(35, 18), 'nod'],
  quote: [['M5 8h38v26H22l-9 8v-8H5z'], ['M14 17h20M14 25h13'], 'write'],
  chat: [['M24 5A18 18 0 0 0 9 33L6 43l10-3A18 18 0 1 0 24 5z'], ['M17 16c-2 8 7 17 15 15l1-5-5-2-2 2c-2-1-4-3-5-5l2-2-2-5z'], 'swing'],
  book: [['M8 7h26a5 5 0 0 1 5 5v30H13a5 5 0 0 1-5-5z', 'M8 37a5 5 0 0 1 5-5h26'], ['M16 15h15M16 22h10'], 'write'],
  map: [['M5 11l12-5 14 5 12-5v32l-12 5-14-5-12 5zM17 6v32M31 11v32'], [o(24, 21, 4)], 'pulse'],
};
export const icon = (name) => {
  const it = ICONS[name]; if (!it) throw new Error(`no icon ${name}`);
  const p = (d, i, c = '') => `<path pathLength="1" class="draw${c}" style="--i:${i}" d="${d.replace(/(\.\d*?)0+(?=\D|$)/g, '$1')}"/>`;
  return `<svg class="ic ic-${it[2]}" viewBox="0 0 48 48" aria-hidden="true">${it[0].map((d, i) => p(d, i)).join('')}<g class="ic-r">${it[1].map((d, i) => p(d, i + it[0].length)).join('')}</g></svg>`;
};
// Which card or step gets which icon, by its Chinese title.
const FOR = {
  尺寸: 'size', 细节: 'detail', 颜色: 'colour', 部位: 'body', '定制还是 Flash': 'pencil', 师傅的经验: 'medal',
  '先等，不要先砍': 'wait', '选 Flash': 'flash', 分次做: 'split', 找过审的新人: 'sprout',
  流汗: 'drop', 太阳: 'sun', 海边和泳池: 'sea', 骑摩托: 'bike',
  要先刷到你: 'scroll', '粉丝少，看起来就不可靠': 'crowd', 好作品会沉下去: 'sink', 每次都从头回答: 'repeat',
  图和意思: 'think', 认出风格: 'sort', 挑师傅: 'find', 聊清楚: 'ask', 当天: 'needle', 四个星期: 'weeks',
  先盖着: 'cover', '轻洗，薄涂': 'wash', '脱皮、发痒': 'peel', 表面愈合: 'healed',
  '「槟城 细线纹身」': 'find', 风格页: 'book', 你的档案: 'page', 'WhatsApp 或 Insta': 'chat',
  一人一页: 'page', 首页留新人位: 'turn', 不显示粉丝数: 'hide', 按作品找人: 'tag', 帮你留愈合照: 'camera', 写你的故事: 'story',
  '3 件愈合照': 'camera', 每件的五个数: 'five', 三个公开价: 'coin', 店里的卫生照片: 'glove', 带你的人: 'mentor', 一段自我介绍: 'quote',
};
export const iconFor = (zh) => (FOR[zh] ? icon(FOR[zh]) : '');
export const NAMES = Object.keys(ICONS);
