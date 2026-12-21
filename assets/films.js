/* Malaysia Tattoo Guide — films drawn by code. No dependencies, no video files.
   Every scene is draw(c, t): the same t always gives the same frame, so it can pause, resume and be tested.
   Plays only while on screen. Reduced motion shows one still frame. One pause button stops them all. */
(function () {
  var html = document.documentElement, zh = html.dataset.lang === 'zh';
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var TAT = '#1b1815', C = {};
  function colours() {
    var s = getComputedStyle(html);
    ['paper', 'paper-2', 'ink', 'muted', 'red', 'skin', 'card'].forEach(function (k) { C[k.replace('-', '')] = s.getPropertyValue('--' + k).trim(); });
  }
  var L = function (a, b) { return zh ? a : b; };

  /* ---------- helpers ---------- */
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var seg = function (t, a, b) { return cl((t - a) / (b - a)); };
  var io = function (x) { return x * x * (3 - 2 * x); };
  var es = function (t, a, b) { return io(seg(t, a, b)); };
  var mix = function (a, b, x) { return a + (b - a) * x; };
  var rnd = function (n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  var TAU = Math.PI * 2;
  function dot(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
  function type(c, s, x, y, size, o) {
    o = o || {};
    var cjk = /[㐀-鿿]/.test(s);
    c.font = (o.w || (cjk ? 600 : 500)) + ' ' + size + 'px ' + (cjk ? "'Noto Serif SC',serif" : o.serif ? "Georgia,serif" : "Oswald,'Arial Narrow',sans-serif");
    c.textAlign = o.a || 'left'; c.fillStyle = o.f || C.ink; c.fillText(s, x, y);
  }
  function poly(d) {
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
    var len = p.getTotalLength(), n = Math.max(8, Math.ceil(len / 0.8)), pts = [];
    for (var i = 0; i <= n; i++) { var q = p.getPointAtLength(len * i / n); pts.push([q.x, q.y]); }
    pts.len = len; return pts;
  }
  /* strokes the first k (0–1) of a set of lines; returns the point the needle is at */
  function trace(c, lines, k) {
    var total = lines.reduce(function (s, l) { return s + l.len; }, 0), left = total * k, tip = lines[0][0];
    c.beginPath();
    for (var i = 0; i < lines.length && left > 0; i++) {
      var l = lines[i], part = Math.min(1, left / l.len), end = part * (l.length - 1), j;
      c.moveTo(l[0][0], l[0][1]);
      for (j = 1; j <= end; j++) c.lineTo(l[j][0], l[j][1]);
      var a = l[Math.floor(end)], b = l[Math.min(l.length - 1, Math.floor(end) + 1)], f = end - Math.floor(end);
      tip = [mix(a[0], b[0], f), mix(a[1], b[1], f)];
      c.lineTo(tip[0], tip[1]); left -= l.len;
    }
    c.stroke(); return tip;
  }
  var ring = function (x, y, r) { return poly('M' + (x + r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 ' + -2 * r + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0'); };
  var FLOWER = [poly('M0 0 L0 -32'), poly('M0 -10 A14 14 0 0 1 -16 -22 A14 14 0 0 1 0 -10'), poly('M0 -18 A14 14 0 0 0 16 -30 A14 14 0 0 0 0 -18')];
  for (var pi = 0; pi < 6; pi++) FLOWER.push(ring(8 * Math.cos(pi * TAU / 6), -46 + 8 * Math.sin(pi * TAU / 6), 7));
  FLOWER.push(ring(0, -46, 3));
  /* age 0 = fresh, 1 = many years: the line spreads and goes pale (layered strokes, no blur filter) */
  function flower(c, k, w, age) {
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = TAT;
    var tip, a = c.globalAlpha;
    if (age > 0) [4.2, 3, 2].forEach(function (m) { c.globalAlpha = a * 0.13 * age; c.lineWidth = w * mix(1, m, age); trace(c, FLOWER, k); });
    c.globalAlpha = a * mix(1, 0.5, age); c.lineWidth = w * mix(1, 1.5, age); tip = trace(c, FLOWER, k);
    c.globalAlpha = a; return tip;
  }
  /* a pen-style machine, needle point at the origin */
  function machine(c, x, y, s, t, angle) {
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(angle);
    var buzz = Math.sin(t * 95) * 1.6;
    c.strokeStyle = C.muted; c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -20 + buzz); c.stroke();
    c.fillStyle = TAT; c.strokeStyle = '#f2ecdf'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-2.5, -12); c.lineTo(2.5, -12); c.lineTo(8, -34); c.lineTo(-8, -34); c.closePath(); c.fill(); c.stroke();
    rr(c, -11, -96, 22, 62, 5); c.fill(); c.stroke();
    c.globalAlpha *= 0.55; for (var i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-8, -42 - i * 7); c.lineTo(8, -46 - i * 7); c.stroke(); } c.globalAlpha /= 0.55;
    c.fillStyle = '#b5382c'; c.fillRect(-11, -104, 22, 8);
    c.fillStyle = TAT; rr(c, -14, -150, 28, 46, 6); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, -150); c.bezierCurveTo(0, -200, 60, -190, 80, -260); c.strokeStyle = TAT; c.lineWidth = 5; c.stroke();
    c.restore();
  }
  function glow(c, x, y, r, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(196,62,44,' + a + ')'); g.addColorStop(1, 'rgba(196,62,44,0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  /* ---------- scenes: [width, height, seconds, still frame, draw] ---------- */
  var S = {};

  /* home: bare skin, the piece is tattooed, priced, then ten years pass */
  S.life = [400, 440, 18, 12.6, function (c, t) {
    c.fillStyle = C.paper2; c.fillRect(0, 0, 400, 440);
    c.save(); c.translate(148, 230); c.rotate(-0.2094); c.fillStyle = C.skin; rr(c, -88, -300, 176, 600, 88); c.fill(); c.restore();
    var k = seg(t, 0.7, 7), age = es(t, 11.5, 15), out = 1 - es(t, 17.3, 18), red = es(t, 1, 5) * (1 - es(t, 7.4, 10.5));
    c.globalAlpha = out;
    glow(c, 124, 215, 120, 0.3 * red);
    c.save(); c.translate(146, 338); c.rotate(-0.2094); c.scale(3.3, 3.3);
    var tip = k > 0 ? flower(c, k, 0.62, age) : [0, 0];
    c.restore();
    var ca = Math.cos(-0.2094), sa = Math.sin(-0.2094), x = 146 + 3.3 * (tip[0] * ca - tip[1] * sa), y = 338 + 3.3 * (tip[0] * sa + tip[1] * ca);
    var away = 1 - es(t, 0, 0.7) + es(t, 7, 8);
    if (away < 1) {
      for (var i = 0; i < 5 && k > 0 && k < 1; i++) { var q = (t * 3 + i * 0.2) % 1; c.globalAlpha = (1 - q) * 0.7; c.fillStyle = TAT; dot(c, x + (rnd(i + Math.floor(t * 3 + i * 0.2)) - 0.5) * 22 * q, y + 9 * q, 1.5 * (1 - q) + 0.3); }
      c.globalAlpha = 1; machine(c, x + 260 * away, y - 190 * away, 0.9, t, 0.62);
    }
    [[L('部位', 'PLACEMENT'), L('前臂', 'Forearm'), 58], [L('尺寸', 'SIZE'), '10 cm', 134], [L('时间', 'TIME'), L('2 小时', '2 hours'), 210], [L('收费', 'CHARGED'), 'RM 450', 286]].forEach(function (r, i) {
      var p = es(t, 7.8 + i * 0.6, 8.4 + i * 0.6); if (!p) return;
      c.globalAlpha = p * out;
      type(c, r[0], 284, r[2] + 8 * (1 - p), 12, { f: C.muted }); type(c, r[1], 284, r[2] + 26 + 8 * (1 - p), i === 3 ? 27 : 21, { f: i === 3 ? C.red : C.ink });
      c.strokeStyle = C.ink; c.lineWidth = 0.8; c.beginPath(); c.moveTo(278 - 26 * p, r[2] + 16); c.lineTo(276, r[2] + 16); c.stroke();
    });
    var y1 = es(t, 11, 11.6);
    if (y1) {
      c.globalAlpha = y1 * out; var yr = Math.round(age * 10);
      type(c, L('过了', 'YEARS LATER'), 284, 362, 12, { f: C.muted }); type(c, yr + L(' 年', yr === 1 ? ' year' : ' years'), 284, 390, 24);
      c.fillStyle = C.paper; c.fillRect(284, 402, 96, 3); c.fillStyle = C.red; c.fillRect(284, 402, 96 * age, 3);
    }
    c.globalAlpha = es(t, 10.2, 10.6) * out; c.strokeStyle = C.red; c.lineWidth = 2; c.strokeRect(20, 390, 108, 30); type(c, L('示例', 'SAMPLE'), 74, 411, 14, { a: 'center', f: C.red });
    c.globalAlpha = 1;
  }];

  /* six families, ink only: the skin swatch is behind the canvas. Board 144 × 89 */
  S.fine = [144, 89, 11, 7, function (c, t) {
    c.globalAlpha = 1 - es(t, 10.2, 11);
    c.translate(72, 80); var sway = Math.sin(t * 1.3) * 0.05 * es(t, 5.5, 7); c.transform(1, 0, -sway, 1, 0, 0);
    var k = seg(t, 0.2, 5.4), tip = flower(c, k, 0.9, 0);
    if (k > 0 && k < 1) { c.fillStyle = '#b5382c'; dot(c, tip[0], tip[1], 1.5 + 0.4 * Math.sin(t * 40)); }
  }];
  S.black = [144, 89, 16, 5, function (c, t) {
    c.translate(72, 44.5); c.fillStyle = c.strokeStyle = TAT;
    var turn = t / 16 * TAU / 4, i, a, g = es(t, 0, 1.2) * (1 - es(t, 15.2, 16));
    c.globalAlpha = g;
    for (i = 0; i < 16; i++) { a = i * TAU / 16 - turn; dot(c, 34 * Math.cos(a), 34 * Math.sin(a), 1.3 + 0.6 * Math.max(0, Math.sin(t * 2 - i * TAU / 16 * 2))); }
    c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 28, 0, TAU * es(t, 0.2, 2.4)); c.stroke();
    for (i = 0; i < 260; i++) { /* dotwork: the shading is only dots, denser towards the centre */
      var on = seg(t, 1.6 + i * 0.022, 1.9 + i * 0.022); if (!on) continue;
      var r = 8 + 19 * Math.pow(rnd(i + 3), 0.8); a = rnd(i + 90) * TAU + turn; c.globalAlpha = g * on * 0.8; dot(c, r * Math.cos(a), r * Math.sin(a), 0.42);
    }
    c.globalAlpha = g; c.rotate(turn);
    for (i = 0; i < 8; i++) {
      var p = es(t, 0.5 + i * 0.2, 1.3 + i * 0.2), len = mix(9, 26, p) + Math.sin(t * 1.6 + i % 2 * Math.PI) * 0.9 * p;
      c.save(); c.rotate(i * TAU / 8); c.globalAlpha = g * p * (i % 2 ? 0.42 : 1); c.beginPath(); c.moveTo(9, 0); c.lineTo(14.5, -3.6); c.lineTo(len, 0); c.lineTo(14.5, 3.6); c.closePath(); c.fill(); c.restore();
    }
    dot(c, 0, 0, 6);
  }];
  S.oriental = [144, 89, 13, 6, function (c, t) {
    c.fillStyle = '#b5382c'; dot(c, 103, 30 + 2.5 * Math.sin(t / 13 * TAU), 13);
    [[52, 1, 4], [63, -1, 0], [76, 1, 13], [89, -1, 0]].forEach(function (row, r) {
      var shift = (row[1] * t / 13 * 26 * 2 + row[2] + 52) % 26, lift = Math.sin(t / 13 * TAU * 2 + r * 1.3) * 2.2;
      for (var x = -26 + shift; x < 172; x += 26) {
        if (r === 0 && Math.sin((x - shift) / 26 * 1.9 + 1) < 0.2) continue;
        var y = row[0] + lift; c.fillStyle = '#e6cdb0'; dot(c, x, y, 13);
        c.strokeStyle = TAT; c.lineWidth = 1.8;
        [12.4, 8.2, 4].forEach(function (q) { c.beginPath(); c.arc(x, y, q, Math.PI, TAU); c.stroke(); });
      }
    });
    c.fillStyle = TAT; /* spray thrown from the front wave */
    for (var i = 0; i < 7; i++) { var q = (t / 13 * 6 + i / 7) % 1; c.globalAlpha = 1 - q; dot(c, 12 + i * 9 + q * 9, 47 - Math.sin(q * Math.PI) * (10 + 8 * rnd(i)), 0.9); }
  }];
  S.western = [144, 89, 6, 2, function (c, t) {
    c.translate(72, 40); c.lineJoin = 'round'; c.strokeStyle = TAT; c.lineWidth = 2.2;
    var b = t % 1.2, beat = 1 + 0.09 * Math.exp(-Math.pow((b - 0.12) / 0.07, 2)) + 0.06 * Math.exp(-Math.pow((b - 0.38) / 0.08, 2));
    [-1, 1].forEach(function (s) {
      c.save(); c.translate(s * 17, 6); c.rotate(s * (Math.sin(t / 6 * TAU * 2) * 0.13)); c.scale(s, 1); c.fillStyle = TAT;
      c.beginPath(); c.moveTo(0, 2); c.arc(11, -11, 16, 2.2, 1.0, true); c.quadraticCurveTo(24, -8, 21, -13); c.quadraticCurveTo(8, -16, 0, 2); c.closePath(); c.fill(); c.restore();
    });
    c.save(); c.scale(beat, beat); c.fillStyle = '#b5382c'; c.beginPath(); c.moveTo(0, 24); c.lineTo(-18.6, 2.5); c.arc(-10.5, -5.5, 11, 2.35, 5.92); c.lineTo(0, -9.5); c.arc(10.5, -5.5, 11, 3.5, 0.79 + TAU - TAU); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.rotate(-0.12); c.fillStyle = '#f2ecdf'; c.lineWidth = 2;
    var wave = function (x) { return Math.sin(x * 0.11 - t / 6 * TAU * 3) * 1.7; }, x;
    [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(s * 22, 4 + wave(s * 22)); c.lineTo(s * 36, 5 + wave(s * 36)); c.lineTo(s * 29, 10.5 + wave(s * 30)); c.lineTo(s * 36, 16 + wave(s * 36)); c.lineTo(s * 22, 15 + wave(s * 22)); c.closePath(); c.fill(); c.stroke(); });
    c.beginPath(); for (x = -26; x <= 26; x += 2) c.lineTo(x, 1 + wave(x)); for (x = 26; x >= -26; x -= 2) c.lineTo(x, 13 + wave(x)); c.closePath(); c.fill(); c.stroke();
  }];
  S.colour = [144, 89, 12, 7, function (c, t) {
    var H = ['#b5382c', '#d99a2b', '#3d7d8a', '#7b5a99', '#4f8a5b'], out = 1 - es(t, 11, 12);
    c.translate(72, 40); c.globalCompositeOperation = 'multiply';
    c.globalAlpha = 0.7 * out; c.strokeStyle = H[4]; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-3, 22); c.lineTo(mix(-3, -8, es(t, 3, 4.4)), mix(22, 45, es(t, 3, 4.4))); if (t > 3) c.stroke();
    H.forEach(function (h, i) { /* wet pigment spreading: three uneven rims */
      var p = seg(t, 0.2 + i * 0.5, 4.6 + i * 0.5); if (!p) return;
      var e = 1 - Math.pow(1 - p, 3), a = i * TAU / 5 - TAU / 4;
      c.fillStyle = h;
      for (var m = 0; m < 3; m++) {
        c.globalAlpha = out * [0.34, 0.26, 0.18][m]; c.beginPath();
        for (var n = 0; n <= 40; n++) { var q = n / 40 * TAU, r = (9.5 + m * 2.4) * e * (1 + 0.1 * Math.sin(q * 3 + i * 2 + m) + 0.06 * Math.sin(q * 7 + i + t * 0.6)); c.lineTo(11 * Math.cos(a) + r * Math.cos(q), 11 * Math.sin(a) + r * Math.sin(q)); }
        c.closePath(); c.fill();
      }
    });
    for (var i = 0; i < 26; i++) { var p = seg(t, 1.5 + i * 0.16, 2.1 + i * 0.16), a = rnd(i) * TAU, r = 25 + 24 * rnd(i + 40); if (!p) continue; c.globalAlpha = 0.75 * out; c.fillStyle = H[i % 5]; dot(c, Math.cos(a) * r * (0.7 + 0.3 * p), Math.sin(a) * r * 0.72 * (0.7 + 0.3 * p), (0.5 + 1.8 * rnd(i + 9)) * p); }
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = es(t, 3, 3.8) * out; c.fillStyle = '#8a5a1c'; dot(c, 0, 0, 4);
  }];
  var TAPS = [];
  (function () { for (var i = -3; i <= 3; i++) for (var j = -3; j <= 3; j++) if (Math.abs(i) + Math.abs(j) <= 3) TAPS.push([i * 7, j * 7]); for (var x = 32; x <= 58; x += 6.5) { TAPS.push([x, 0]); TAPS.unshift([-x, 0]); } })();
  S.hand = [144, 89, 12, 10, function (c, t) {
    c.translate(72, 44.5); var out = 1 - es(t, 11.2, 12), rate = 0.24, n = t / rate, now = Math.floor(n), f = n - now; c.fillStyle = TAT;
    TAPS.forEach(function (d, i) {
      var p = cl((n - i - 0.5) * 3); if (!p) return; c.globalAlpha = out; dot(c, d[0], d[1], 1.7 * p);
      var w = (n - i - 0.5) / 2.4; if (w < 1) { c.globalAlpha = (1 - w) * 0.6; c.strokeStyle = '#b5382c'; c.lineWidth = 0.6; c.beginPath(); c.arc(d[0], d[1], 1.7 + 7 * w, 0, TAU); c.stroke(); }
    });
    var leave = es(t, TAPS.length * rate, TAPS.length * rate + 0.8); if (leave >= 1) return;
    var a = TAPS[Math.min(now, TAPS.length - 1)], b = TAPS[Math.min(now + 1, TAPS.length - 1)], m = io(cl((f - 0.6) / 0.4)), x = mix(a[0], b[0], m) + 60 * leave, y = mix(a[1], b[1], m) - 50 * leave, hit = Math.abs(f - 0.5) < 0.5 ? Math.cos((f - 0.5) * Math.PI) : 0, up = 3.4 * (1 - hit);
    c.globalAlpha = out * (1 - leave); c.lineCap = 'round'; c.strokeStyle = '#7a5a34'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + 3, y - 5 - up); c.lineTo(x + 52, y - 34 - up); c.stroke();
    c.strokeStyle = TAT; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - up); c.lineTo(x + 3, y - 5 - up); c.stroke();
    c.save(); c.translate(x + 34, y - 27 - up); c.rotate(-1.35 + 0.42 * (1 - hit)); c.strokeStyle = '#4c3820'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -1); c.lineTo(38, -1); c.stroke(); c.restore();
  }];

  /* needle depth: too shallow sheds, right depth stays, too deep spreads */
  S.depth = [640, 400, 18, 13.5, function (c, t) {
    var top = 176, der = 212, fat = 320, X = [200, 372, 544], out = 1 - es(t, 17.2, 18), later = es(t, 6.2, 11), i, n;
    c.fillStyle = C.card; c.fillRect(0, 0, 640, 400);
    c.fillStyle = '#e6cdb0'; c.fillRect(0, top, 640, 40); c.fillStyle = '#d8a58c'; c.fillRect(0, der, 640, 110); c.fillStyle = '#ecd08a'; c.fillRect(0, fat, 640, 80);
    c.fillStyle = '#d8a58c'; c.beginPath(); c.moveTo(0, der + 8); for (n = 0; n <= 64; n++) c.lineTo(n * 10, der + 5 * Math.sin(n * 0.9)); c.lineTo(640, der + 8); c.fill();
    c.fillStyle = 'rgba(255,255,255,.28)'; for (n = 0; n < 34; n++) dot(c, n * 19 + 6, fat + 22 + (n % 3) * 22, 11);
    [[L('表皮', 'Epidermis'), top + 25], [L('真皮', 'Dermis'), der + 62], [L('脂肪', 'Fat'), fat + 48]].forEach(function (r) { type(c, r[0], 16, r[1], zh ? 24 : 20, { f: '#1b1815' }); });
    var D = [top + 17, der + 42, fat + 24], N = [L('太浅', 'Too shallow'), L('刚好', 'Right'), L('太深', 'Too deep')], V = [L('会掉色', 'Fades out'), L('留得住', 'Stays'), L('会晕开', 'Spreads')];
    X.forEach(function (x, k) {
      var here = es(t, 0.3 + k * 0.4, 1 + k * 0.4) * (1 - es(t, 5.4, 6.2));
      for (i = 0; i < 46; i++) { /* pigment left by each stroke */
        var born = 1.2 + k * 0.4 + i * 0.085, p = seg(t, born, born + 0.15); if (!p) continue;
        var dx = (rnd(i + k * 60) - 0.5) * 34, dy = (rnd(i + k * 60 + 30) - 0.5) * (k ? 22 : 9), a = 0.92, r = 3.1;
        if (k === 0) { var go = i % 9 ? es(later, i / 60, i / 60 + 0.24) : 0; dy -= go * 34; dx += go * 16 * (rnd(i) - 0.5); a *= 1 - go; }
        if (k === 1) { dx *= 1 + 0.12 * later; a -= 0.12 * later; }
        if (k === 2) { dx *= 1 + 3.1 * later; dy *= 1 + 0.9 * later; a -= 0.55 * later; r += 2.4 * later; }
        c.globalAlpha = a * p * out; c.fillStyle = TAT; dot(c, x + dx, D[k] + dy, r);
      }
      if (here > 0) { /* needle, tip reaching its depth */
        var hit = 0.5 + 0.5 * Math.cos(t * 16 + k), y = mix(top - 20, D[k], hit) - 140 * (1 - here); c.globalAlpha = here;
        c.strokeStyle = '#8a8178'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 60); c.stroke(); c.fillStyle = TAT; rr(c, x - 10, y - 260, 20, 200, 5); c.fill(); c.strokeStyle = '#f2ecdf'; c.lineWidth = 2; c.stroke();
      }
      c.globalAlpha = es(t, 6.2, 7) * out; /* the same line seen from above */
      if (c.globalAlpha) {
        var G = c.globalAlpha; c.fillStyle = '#e6cdb0'; rr(c, x - 76, 22, 152, 62, 4); c.fill(); c.strokeStyle = TAT; c.lineCap = 'round';
        if (k === 0) for (n = 0; n < 12; n++) { c.globalAlpha = G * (1 - later * (n % 4 === 1 ? 0.45 : 0.93)); c.lineWidth = 5; c.beginPath(); c.moveTo(x - 60 + n * 10, 53); c.lineTo(x - 52 + n * 10, 53); c.stroke(); }
        else [[5, k === 1 ? 1 : 1 - 0.55 * later], [k === 1 ? 6.5 : mix(5, 14, later), 0.3 * later], [k === 1 ? 7 : mix(5, 24, later), 0.22 * later], [k === 1 ? 7 : mix(5, 36, later), 0.14 * later]].forEach(function (q) { c.globalAlpha = G * q[1]; c.lineWidth = q[0]; c.beginPath(); c.moveTo(x - 56, 53); c.lineTo(x + 56, 53); c.stroke(); });
      }
      c.globalAlpha = es(t, 6.2, 7) * out;
      var end = es(t, 11, 11.8); if (end < 1) { c.globalAlpha *= 1 - end; type(c, N[k], x, 130, zh ? 28 : 25, { a: 'center' }); }
      if (end > 0) { c.globalAlpha = end * out; type(c, N[k], x, 116, zh ? 22 : 20, { a: 'center', f: C.muted }); type(c, V[k], x, 150, zh ? 31 : 28, { a: 'center', f: k === 1 ? C.ink : C.red }); }
    });
    c.globalAlpha = es(t, 6.4, 7) * out; type(c, L('从上面看', 'From above'), 16, 60, zh ? 22 : 20, { f: C.muted }); c.globalAlpha = 1;
  }];

  /* a drawing travels from paper to skin: drawn, printed, tattooed, wiped */
  S.stencil = [640, 360, 16, 14.6, function (c, t) {
    var VIO = '#6d56a8', out = 1 - es(t, 15.2, 16), fly = es(t, 3.2, 4.8), lift = es(t, 5.6, 7), k = seg(t, 7.4, 12), wipe = es(t, 12.7, 14), i;
    c.fillStyle = C.card; c.fillRect(0, 0, 640, 360);
    c.save(); c.translate(430, 150); c.rotate(-0.12); c.fillStyle = C.skin; rr(c, -130, -260, 260, 560, 120); c.fill(); c.restore();
    var X = 430, Y = 262, put = function (col, kk, w, a) { c.save(); c.globalAlpha = a; c.translate(X, Y); c.scale(3.6, 3.6); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = w; var p = trace(c, FLOWER, kk); c.restore(); return p; };
    c.save(); /* the print goes wherever the cloth has passed */
    var cloth = 300 + 290 * wipe; if (wipe > 0) { c.beginPath(); c.rect(cloth, 0, 640, 360); c.clip(); }
    if (lift > 0) put(VIO, 1, 0.9, 0.8 * lift * out); c.restore();
    glow(c, X, 160, 120, 0.24 * es(t, 8, 11.5) * (1 - es(t, 13, 15)));
    var tip = k > 0 ? put(TAT, k, 0.95, out) : [0, 0];
    if (lift < 1) { /* the sheet */
      var px = mix(150, X, fly), py = 160 - 60 * Math.sin(fly * Math.PI), turn = Math.cos(fly * Math.PI);
      c.save(); c.globalAlpha = (1 - lift) * out; c.translate(px + 120 * lift, py - 60 * lift); c.rotate(0.5 * lift - 0.03); c.scale(Math.abs(turn) < 0.05 ? 0.05 : turn, 1);
      c.fillStyle = '#fffdf6'; c.strokeStyle = '#1b1815'; c.lineWidth = 2; c.fillRect(-95, -130, 190, 260); c.strokeRect(-95, -130, 190, 260);
      c.translate(0, 102); c.scale(3.6, 3.6); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = VIO; c.lineWidth = 0.9; c.globalAlpha *= fly > 0.5 ? 0.35 : 1; var pen = trace(c, FLOWER, seg(t, 0.4, 2.9)); c.restore();
      if (t < 3) { c.save(); c.translate(150 + pen[0] * 3.6, 262 + pen[1] * 3.6); c.rotate(0.6); c.fillStyle = '#d99a2b'; c.strokeStyle = '#1b1815'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-7, -18); c.lineTo(-7, -90); c.lineTo(7, -90); c.lineTo(7, -18); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    }
    var away = 1 - es(t, 6.9, 7.4) + es(t, 12, 12.7); if (away < 1) machine(c, X + 3.6 * tip[0] + 200 * away, Y + 3.6 * tip[1] - 170 * away, 0.95, t, 0.6);
    if (wipe > 0 && wipe < 1) { c.save(); c.translate(cloth, 165 + 26 * Math.sin(t * 9)); c.rotate(0.1 * Math.sin(t * 9)); c.fillStyle = '#fffdf6'; c.strokeStyle = '#b9ae9c'; c.lineWidth = 2; rr(c, -44, -58, 88, 116, 16); c.fill(); c.stroke(); c.fillStyle = 'rgba(109,86,168,.35)'; dot(c, 14, 8, 18 * wipe); c.restore(); }
    c.globalAlpha = out; var step = t < 3.2 ? 0 : t < 7.2 ? 1 : t < 12.7 ? 2 : 3, W = [L('画稿', 'Draw'), L('转印', 'Print'), L('走线', 'Line'), L('擦干净', 'Wipe')];
    c.globalAlpha = out * es(t, 0, 0.5); type(c, W[step], step ? 40 : 250, step ? 170 : 60, step ? 44 : 26, { f: C.ink });
    W.forEach(function (w, n) { c.globalAlpha = out; c.fillStyle = n <= step ? C.red : C.paper2; rr(c, 40 + n * 44, 322, 36, 8, 4); c.fill(); }); c.globalAlpha = 1;
  }];

  /* 28 days: covered, washed, peeling, settled */
  S.heal = [640, 360, 17, 15, function (c, t) {
    var day = 28 * seg(t, 1, 14.5), out = 1 - es(t, 16.3, 17), i;
    c.fillStyle = C.skin; c.fillRect(0, 0, 360, 360); c.fillStyle = C.card; c.fillRect(360, 0, 280, 360);
    var red = 1 - es(day, 1, 7), peel = es(day, 4, 7) * (1 - es(day, 12, 15)), dull = es(day, 5, 10) * (1 - es(day, 16, 27));
    glow(c, 180, 170, 185, 0.42 * red);
    c.save(); c.translate(180, 330); c.scale(5, 5); c.globalAlpha = 1 - 0.5 * dull; flower(c, 1, 0.85, 0.35 * dull + 0.12 * es(day, 20, 28)); c.restore(); c.globalAlpha = 1;
    for (i = 0; i < 70; i++) { /* dry flakes lift and fall */
      var x = 70 + 220 * rnd(i), y = 40 + 270 * rnd(i + 200), d0 = 5 + 8 * rnd(i + 77), up = es(day, d0 - 1.6, d0), fall = seg(day, d0, d0 + 3); if (!up || fall >= 1) continue;
      c.save(); c.translate(x + Math.sin(fall * 7 + i) * 12, y + 190 * fall * fall); c.rotate(rnd(i) * 6 + fall * 3); c.globalAlpha = up * (1 - fall) * 0.95;
      c.fillStyle = i % 3 ? '#f3e3cb' : '#4c443b'; c.beginPath(); c.ellipse(0, 0, 11 * up, 5 + 2 * rnd(i + 5), 0, 0, TAU); c.fill(); c.restore();
    }
    var film = 1 - es(day, 0.6, 2.2); /* clear wrap peeled away */
    if (film > 0) { c.save(); c.translate(360 * (1 - film) * -1, 0); c.globalAlpha = 0.34; c.fillStyle = '#fff'; c.fillRect(34, 22, 292, 316); c.globalAlpha = 0.6; c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(34, 22, 292, 316); c.globalAlpha = 0.5; var gx = 34 + ((t * 90) % 292); c.beginPath(); c.moveTo(gx, 22); c.lineTo(Math.max(34, gx - 60), 338); c.stroke(); c.restore(); }
    var drops = es(day, 2, 3) * (1 - es(day, 4.5, 6)); /* rinse */
    if (drops) for (i = 0; i < 16; i++) { var q = (t * 1.1 + rnd(i)) % 1; c.globalAlpha = drops * 0.75; c.fillStyle = '#6fa3ad'; c.beginPath(); c.ellipse(50 + 260 * rnd(i + 9), -10 + 380 * q, 2.6, 8, 0, 0, TAU); c.fill(); }
    c.globalAlpha = out;
    var n = Math.round(day), st = n < 1 ? 0 : n < 4 ? 1 : n < 15 ? 2 : 3;
    type(c, L('第', 'DAY'), 392, 70, 24, { f: C.muted }); type(c, String(Math.round(day)), 388, 170, 108, { f: C.red, w: 400 });
    if (zh) type(c, '天', 392 + (day < 9.5 ? 62 : 112), 168, 28, { f: C.muted });
    type(c, [L('先盖着', 'Keep covered'), L('轻洗，薄涂', 'Wash, thin layer'), L('脱皮，别抓', 'Peeling. No picking'), L('表面愈合', 'Surface healed')][st], 392, 226, zh ? 32 : 27);
    c.strokeStyle = C.muted; c.lineWidth = 2; c.beginPath(); c.moveTo(396, 288); c.lineTo(604, 288); c.stroke(); c.strokeStyle = C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(396, 288); c.lineTo(396 + 208 * day / 28, 288); c.stroke();
    [0, 1, 4, 15].forEach(function (d) { c.fillStyle = day >= d ? C.red : C.muted; dot(c, 396 + 208 * d / 28, 288, 7); }); c.globalAlpha = 1;
  }];

  /* size against price: below a point the design shrinks but the bill does not */
  S.size = [640, 360, 16, 13, function (c, t) {
    var out = 1 - es(t, 15.3, 16), a = es(t, 4, 5.6), b = es(t, 8.4, 10.2);
    c.fillStyle = C.skin; c.fillRect(0, 0, 300, 360); c.fillStyle = C.card; c.fillRect(300, 0, 340, 360);
    var cm = mix(mix(2, 5, a), 12, b), px = 25; /* 25 board units = 1 cm */
    c.save(); c.translate(150, 180 + cm * px / 2); c.scale(cm * px / 61, cm * px / 61); c.globalAlpha = out; flower(c, seg(t, 0.2, 2), 0.7 + 1 / cm, 0); c.restore();
    c.globalAlpha = out; c.strokeStyle = TAT; c.lineWidth = 2; c.beginPath(); c.moveTo(270, 180 - cm * px / 2); c.lineTo(270, 180 + cm * px / 2); c.moveTo(262, 180 - cm * px / 2); c.lineTo(278, 180 - cm * px / 2); c.moveTo(262, 180 + cm * px / 2); c.lineTo(278, 180 + cm * px / 2); c.stroke();
    var lo = mix(200, 600, b), hi = mix(mix(250, 400, a), 1200, b), sc = 272 / 1200, names = [L('2 cm', '2 cm'), '5 cm', L('手掌大', 'Palm size')], k = b > 0.5 ? 2 : a > 0.5 ? 1 : 0;
    c.globalAlpha = out * Math.pow(Math.min(Math.abs(2 * a - 1), Math.abs(2 * b - 1)), 0.6); /* labels step aside while the size changes */
    type(c, names[k], 334, 66, 34);
    var la = c.globalAlpha; c.globalAlpha = out; c.fillStyle = C.paper2; c.fillRect(334, 96, 272, 26); c.fillStyle = C.red; c.fillRect(334 + lo * sc, 96, (hi - lo) * sc * es(t, 1.2, 2.2), 26);
    c.strokeStyle = C.ink; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(334 + 200 * sc, 84); c.lineTo(334 + 200 * sc, 134); c.stroke(); c.setLineDash([]);
    c.globalAlpha = la; type(c, ['RM 200 – 250', 'RM 200 – 400', 'RM 600 – 1,200'][k], 334, 186, 40, { f: C.red });
    type(c, k ? L('粗估', 'Rough estimate') : L('报道过的最低消费', 'Minimum charge, as reported'), 334, 222, zh ? 22 : 19, { f: C.muted });
    type(c, [L('再小，也有最低消费', 'Smaller is not cheaper'), L('大一点，价钱差不多', 'Bigger, similar bill'), L('大图才按时间往上加', 'Large pieces add hours')][k], 334, 290, zh ? 28 : 28); c.globalAlpha = 1;
  }];

  /* a feed buries the post; a page is found by people searching */
  S.feed = [640, 380, 18, 15, function (c, t) {
    var out = 1 - es(t, 17.2, 18), turn = es(t, 6.4, 8), i;
    c.fillStyle = C.card; c.fillRect(0, 0, 640, 380);
    var px = mix(320, 116, turn);
    c.save(); c.globalAlpha = out * mix(1, 0.4, turn); c.fillStyle = C.paper; rr(c, px - 86, 24, 172, 250, 18); c.fill(); c.save(); c.clip();
    var step = 78, go = Math.pow(Math.min(t, 18), 1.5) * 13, mineY = 40 + Math.max(0, go - 40) - 12;
    for (i = 0; i < 40; i++) {
      var y = 40 + go - i * step + 0; if (y < -90 || y > 290 || i === 0) continue;
      c.fillStyle = ['#8d8579', '#b9ae9c', '#6f675c', '#a3937c'][i % 4]; c.fillRect(px - 72, y, 144, 66);
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.arc(px - 30 + 60 * rnd(i), y + 34, 10 + 12 * rnd(i + 8), 0, TAU * (0.5 + 0.5 * rnd(i + 3))); c.stroke();
    }
    c.restore(); c.strokeStyle = C.ink; c.lineWidth = 3; rr(c, px - 86, 24, 172, 250, 18); c.stroke(); c.restore();
    /* your piece: sinks with the feed, then lifts out and becomes a page */
    var sinkY = 40 + go, w = mix(144, 214, turn), h = mix(66, 262, turn), x = mix(px - 72, 392, turn), yy = turn ? mix(276, 24, turn) : sinkY;
    c.save(); c.globalAlpha = out;
    if (!turn) { rr(c, px - 85, 25, 170, 248, 17); c.clip(); }
    if (turn || sinkY < 290) {
      c.fillStyle = C.skin; c.fillRect(x, yy, w, mix(66, 130, turn)); if (turn) { c.fillStyle = C.paper; c.fillRect(x, yy + mix(66, 130, turn), w, h - mix(66, 130, turn)); }
      c.save(); c.translate(x + w / 2, yy + mix(60, 122, turn)); var s = mix(0.95, 2, turn); c.scale(s, s); flower(c, 1, 1.1, 0); c.restore();
      c.strokeStyle = C.red; c.lineWidth = 4; c.strokeRect(x, yy, w, h);
      [L('作品和价钱', 'Work and prices'), L('愈合照', 'Healed photos'), 'WhatsApp'].forEach(function (s, i) { var p = es(t, 8 + i * 0.4, 8.6 + i * 0.4); c.globalAlpha = out * p; c.fillStyle = C.red; dot(c, 412, yy + 158 + i * 37, 5); type(c, s, 428, yy + 166 + i * 37, 22); });
    }
    c.restore();
    [L('槟城 细线', 'fine line penang'), L('小图 多少钱', 'small tattoo price'), L('点刺 新人', 'new dotwork artist')].forEach(function (q, i) { /* searches arrive */
      var a = es(t, 9.4 + i * 1.3, 10.6 + i * 1.3); if (!a) return; c.globalAlpha = out * Math.min(1, a * 2);
      c.font = zh ? "600 23px 'Noto Serif SC'" : "500 21px Oswald"; var ww = c.measureText(q).width + 58, xx = mix(-ww, 372 - ww, a), y = 50 + i * 76;
      c.fillStyle = C.ink; rr(c, xx, y, ww, 48, 24); c.fill(); c.strokeStyle = C.paper; c.lineWidth = 3; c.beginPath(); c.arc(xx + 24, y + 22, 7, 0, TAU); c.moveTo(xx + 29, y + 27); c.lineTo(xx + 35, y + 33); c.stroke(); type(c, q, xx + 44, y + 32, zh ? 23 : 21, { f: C.paper });
      var pulse = seg(t, 10.5 + i * 1.3, 11.3 + i * 1.3); if (pulse > 0 && pulse < 1) { c.globalAlpha = 1 - pulse; c.strokeStyle = C.red; c.lineWidth = 4; c.strokeRect(392 - 14 * pulse, 24 - 14 * pulse, 214 + 28 * pulse, 262 + 28 * pulse); }
    });
    var one = es(t, 1, 1.8) * (1 - es(t, 6, 6.6)), two = es(t, 8.4, 9.2);
    c.globalAlpha = one * out; type(c, L('只有动态：新的一来，你就沉下去', 'Feed only: new posts push you down'), 320, 340, zh ? 28 : 27, { a: 'center' });
    c.globalAlpha = two * out; type(c, L('有自己的一页：有人搜，就找得到', 'Your own page: found by search'), 320, 340, zh ? 28 : 27, { a: 'center' }); c.globalAlpha = 1;
  }];

  /* ---------- player ---------- */
  var films = [], paused = false;
  try { paused = localStorage.getItem('mtg-pause') === '1'; } catch (e) {}
  function Film(canvas, scene) {
    this.cv = canvas; this.c = canvas.getContext('2d'); this.s = scene; this.t = 0; this.on = false; this.size(); films.push(this);
  }
  Film.prototype.size = function () {
    var w = this.cv.clientWidth, d = Math.min(2, window.devicePixelRatio || 1); if (!w) return;
    this.cv.width = Math.round(w * d); this.cv.height = Math.round(w * d * this.s[1] / this.s[0]); this.k = this.cv.width / this.s[0]; this.draw();
  };
  Film.prototype.draw = function (at) {
    var c = this.c; if (!this.k) return;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, this.cv.width, this.cv.height); c.setTransform(this.k, 0, 0, this.k, 0, 0);
    this.s[4](c, at != null ? at : still.matches ? this.s[3] : this.t % this.s[2]);
  };
  var last = 0, running = false;
  function tick(now) {
    if (paused || still.matches || document.hidden || !films.some(function (f) { return f.on; })) { running = false; return; }
    var dt = (now - last) / 1000;
    if (dt > 0.031) { last = now; films.forEach(function (f) { if (f.on) { f.t += Math.min(dt, 0.1); f.draw(); } }); }
    requestAnimationFrame(tick);
  }
  function wake() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(tick); }
  var buttons = [];
  function label() {
    buttons.forEach(function (b) { b.textContent = paused ? '▶' : '❚❚'; b.setAttribute('aria-label', paused ? L('播放动画', 'Play animations') : L('暂停动画', 'Pause animations')); });
  }
  function pauseButton(parent) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'film-pause'; parent.appendChild(b); buttons.push(b);
    b.addEventListener('click', function () { paused = !paused; try { localStorage.setItem('mtg-pause', paused ? '1' : '0'); } catch (e) {} label(); if (!paused) wake(); });
  }
  var seen = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.film.on = e.isIntersecting; }); wake();
  }, { threshold: 0.15 }) : null;
  function mount(box, scene, cls) {
    var cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.className = cls; box.appendChild(cv);
    cv.film = new Film(cv, scene); if (seen) seen.observe(cv); else { cv.film.on = true; }
    return cv.film;
  }

  /* ink drifting in water behind the newcomer band */
  function ink(box) {
    var mast = box.dataset.ink === 'mast';
    var cv = document.createElement('canvas'), g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return;
    cv.className = mast ? 'ink-mast' : 'ink-bg'; cv.setAttribute('aria-hidden', 'true'); box.prepend(cv);
    var fs = 'precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 k;' +
      'float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}' +
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
      'float b(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}' +
      'void main(){vec2 u=gl_FragCoord.xy/r.y;vec2 q=vec2(b(u*1.7+t*.05),b(u*1.7+vec2(5.2,1.3)-t*.04));q+=.35*exp(-6.*dot(u-m,u-m))*vec2(sin(t),cos(t));' +
      'vec2 w=vec2(b(u*1.7+3.*q+vec2(1.7,9.2)+t*.07),b(u*1.7+3.*q+vec2(8.3,2.8)-t*.06));float v=b(u*1.7+3.2*w);' +
      'float s=smoothstep(.38,.86,v)*.5+smoothstep(.55,.62,v)*(1.-smoothstep(.62,.72,v))*.22;gl_FragColor=vec4(k*s,s);}';
    var pr = g.createProgram();
    [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [g.FRAGMENT_SHADER, fs]].forEach(function (x) { var s = g.createShader(x[0]); g.shaderSource(s, x[1]); g.compileShader(s); g.attachShader(pr, s); });
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) { cv.remove(); return; }
    g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
    var U = function (n) { return g.getUniformLocation(pr, n); }, ur = U('r'), ut = U('t'), um = U('m'), uk = U('k'), mouse = [0.8, 0.5];
    box.addEventListener('pointermove', function (e) { var r = box.getBoundingClientRect(); mouse = [(e.clientX - r.left) / r.height, 1 - (e.clientY - r.top) / r.height]; });
    var f = { t: 20, on: false, size: function () { cv.width = Math.max(1, box.clientWidth / 2 | 0); cv.height = Math.max(1, box.clientHeight / 2 | 0); g.viewport(0, 0, cv.width, cv.height); f.draw(); },
      draw: function () { g.uniform2f(ur, cv.width, cv.height); g.uniform1f(ut, f.t); g.uniform2f(um, mouse[0], mouse[1]); var d = matchMedia('(prefers-color-scheme:dark)').matches; if (mast) g.uniform3f(uk, d ? 0.88 : 0.95, d ? 0.38 : 0.2, d ? 0.31 : 0.14); else g.uniform3f(uk, d ? 0.72 : 0.45, d ? 0.6 : 0.2, d ? 0.46 : 0.15); g.drawArrays(g.TRIANGLES, 0, 3); } };
    cv.film = f; films.push(f); f.size(); if (seen) seen.observe(cv);
  }

  colours();
  document.querySelectorAll('[data-film]').forEach(function (el) {
    var scene = S[el.dataset.film]; if (!scene) return;
    el.style.aspectRatio = scene[0] + '/' + scene[1]; el.classList.add('film-on'); mount(el, scene, 'film-cv'); if (!still.matches) pauseButton(el.closest('.film') || el); /* beside the caption, so it never covers the words */
  });
  document.querySelectorAll('[data-specimen][data-live]').forEach(function (el, i) {
    var scene = S[el.dataset.specimen]; if (!scene) return; el.classList.add('live'); mount(el, scene, 'film-cv aging').t = i * 0.4;
    if (!still.matches && el.dataset.live === 'solo') pauseButton(el);
  });
  document.querySelectorAll('[data-pause]').forEach(function (el) { if (!still.matches) pauseButton(el); });
  document.querySelectorAll('[data-ink]').forEach(ink);
  /* the page as one long line: a needle rides down it as you scroll */
  if (!still.matches) (function () {
    var rail = document.createElement('div'); rail.className = 'rail'; rail.setAttribute('aria-hidden', 'true'); rail.innerHTML = '<i></i><svg viewBox="0 0 24 60"><path d="M12 60V42M8 30h8l-2 12h-4zM7 4h10v26H7zM7 11h10M7 18h10"/></svg>'; document.body.appendChild(rail);
    var ask = false, move = function () { ask = false; var m = html.scrollHeight - innerHeight; rail.style.setProperty('--p', m > 0 ? cl(scrollY / m).toFixed(4) : 0); };
    addEventListener('scroll', function () { if (!ask) { ask = true; requestAnimationFrame(move); } }, { passive: true }); addEventListener('resize', move); move();
  })();
  label();
  var redraw = function () { colours(); films.forEach(function (f) { f.size(); }); }, timer;
  addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(redraw, 150); });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', redraw);
  if (still.addEventListener) still.addEventListener('change', function () { redraw(); wake(); });
  document.addEventListener('visibilitychange', wake);
  if (document.fonts) document.fonts.ready.then(redraw);
  /* tests: films.at(name, seconds) freezes one scene on one frame */
  window.films = { scenes: S, all: films, at: function (cv, t) { paused = true; cv.film.draw(t); } };
})();
