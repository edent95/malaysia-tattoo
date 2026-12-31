/* Malaysia Tattoo Guide — shared behaviour: contact clicks, scroll reveals, count-up, style specimens.
   No dependencies. Everything animates once when it scrolls into view; reduced motion shows the end state (CSS). */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* ---- language: each language has its own URL; remember the choice for the root page ---- */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a');
    if (!link) return;
    if (link.dataset.set) try { localStorage.setItem('mtg-lang', link.dataset.set); } catch (e) {}
    if (typeof gtag !== 'function') return;
    /* contact = a tap towards an artist; used as the key event in GA4 */
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(link.href)) gtag('event', 'contact', { method: 'whatsapp', page_path: location.pathname });
    else if (/^https:\/\/((www\.)?instagram\.com|ig\.me)\//.test(link.href)) gtag('event', 'contact', { method: 'instagram', page_path: location.pathname });
    else if (/^https:\/\/nick\.tattoo\//.test(link.href)) gtag('event', 'studio_click', { page_path: location.pathname });
  });

  /* ---- style specimens, viewBox 144 × 89 ---- */
  function polar(r, deg) {
    var a = (deg * Math.PI) / 180;
    return [Math.round(r * Math.cos(a) * 100) / 100, Math.round(r * Math.sin(a) * 100) / 100];
  }
  function flower(w) {
    var s = '<g class="ln" style="stroke-width:' + w + '">' +
      '<path pathLength="1" class="draw" d="M0 0 L0 -32"/>' +
      '<path pathLength="1" class="draw" style="--i:2" d="M0 -10 A14 14 0 0 1 -16 -22 A14 14 0 0 1 0 -10 Z"/>' +
      '<path pathLength="1" class="draw" style="--i:3" d="M0 -18 A14 14 0 0 0 16 -30 A14 14 0 0 0 0 -18 Z"/>';
    [0, 60, 120, 180, 240, 300].forEach(function (deg, i) {
      var p = polar(8, deg);
      s += '<circle pathLength="1" class="draw" style="--i:' + (5 + i) + '" cx="' + p[0] + '" cy="' + (p[1] - 46) + '" r="7"/>';
    });
    return s + '<circle pathLength="1" class="draw" style="--i:11" cx="0" cy="-46" r="3"/></g>';
  }
  var INK = {
    fine: function () { return '<g transform="translate(72 80)">' + flower(0.9) + '</g>'; },
    black: function () {
      var s = '<g transform="translate(72 44.5)">';
      for (var i = 0; i < 16; i++) { var p = polar(34, i * 22.5); s += '<circle class="fill pop" style="--i:' + (i * 0.3 + 5) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="1.3"/>'; }
      s += '<circle pathLength="1" r="28" class="ln draw" style="stroke-width:1.5"/>';
      for (var k = 0; k < 8; k++) {
        var d = k * 45 - 90;
        var pts = [polar(9, d), polar(15, d - 14), polar(26, d), polar(15, d + 14)].map(function (q) { return q.join(','); }).join(' ');
        s += '<polygon class="fill pop" style="--i:' + (k * 0.5 + 1) + ';fill-opacity:' + (k % 2 ? 0.42 : 1) + '" points="' + pts + '"/>';
      }
      return s + '<circle r="6" class="fill pop"/></g>';
    },
    oriental: function (clip) {
      var rows = [[63, [0, 26, 52, 78, 104, 130, 156]], [76, [13, 39, 65, 91, 117, 143]], [89, [0, 26, 52, 78, 104, 130, 156]]];
      var s = '<g clip-path="url(#' + clip + ')"><circle cx="103" cy="30" r="13" class="red pop" style="--i:4"/>';
      rows.forEach(function (row, r) {
        row[1].forEach(function (x) {
          s += '<g transform="translate(' + x + ' ' + row[0] + ')"><circle r="13" class="skin"/>';
          [13, 8.5, 4].forEach(function (rad) { s += '<path pathLength="1" class="ln draw" style="stroke-width:1.8;--i:' + r * 2 + '" d="M' + -rad + ' 0 A' + rad + ' ' + rad + ' 0 0 1 ' + rad + ' 0"/>'; });
          s += '</g>';
        });
      });
      return s + '</g>';
    },
    western: function () {
      return '<g transform="translate(72 40)">' +
        '<path class="fill bold pop" d="M-19 8 A16 16 0 0 1 -38 -6 A16 16 0 0 1 -19 8 Z"/>' +
        '<path class="fill bold pop" d="M19 8 A16 16 0 0 0 38 -6 A16 16 0 0 0 19 8 Z"/>' +
        '<path class="red bold pop" style="--i:2" d="M0 24 L-18.6 2.5 A11 11 0 1 1 0 -9.5 A11 11 0 1 1 18.6 2.5 Z"/>' +
        '<g transform="rotate(-7)"><g class="pop" style="--i:4">' +
        '<polygon class="cream bold" points="-34,3 -26,9 -34,15 -22,15 -22,3"/><polygon class="cream bold" points="34,3 26,9 34,15 22,15 22,3"/>' +
        '<rect class="cream bold" x="-26" y="1" width="52" height="12" rx="2"/></g></g></g>';
    },
    colour: function () {
      var hues = ['#b5382c', '#d99a2b', '#3d7d8a', '#7b5a99', '#4f8a5b'];
      var s = '<g transform="translate(72 40)"><path class="pop" style="fill:none;stroke:#4f8a5b;stroke-width:3;stroke-linecap:round;opacity:.7" d="M-3 24 L-8 44"/>';
      hues.forEach(function (hue, i) { var p = polar(11, i * 72 - 90); s += '<circle class="wash pop" style="--i:' + i + ';fill:' + hue + '" cx="' + p[0] + '" cy="' + p[1] + '" r="12"/>'; });
      s += '<circle r="4" class="pop" style="--i:6;fill:#8a5a1c"/>';
      [[-34, -18, 2.4, 0], [-42, -6, 1.4, 2], [33, -22, 2, 3], [41, -12, 1.2, 1], [30, 22, 1.8, 0], [-28, 20, 1.3, 4]].forEach(function (d, i) {
        s += '<circle class="wash pop" style="--i:' + (6 + i * 0.5) + ';fill:' + hues[d[3]] + '" cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '"/>';
      });
      return s + '</g>';
    },
    hand: function () {
      var dots = [], i, j, x;
      for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) if (Math.abs(i) + Math.abs(j) <= 3) dots.push([i * 7, j * 7]);
      for (x = 32; x <= 58; x += 6.5) dots.push([x, 0], [-x, 0]);
      return '<g transform="translate(72 44.5)">' + dots.map(function (d, n) {
        return '<circle class="fill pop" style="--i:' + n * 0.25 + '" cx="' + d[0] + '" cy="' + d[1] + '" r="1.7"/>';
      }).join('') + '</g>';
    }
  };
  var drawn = 0;
  function specimen(el, kind) {
    var clip = 'spec-clip-' + drawn++;
    el.innerHTML = '<svg viewBox="0 0 144 89" class="spec" aria-hidden="true"><defs><clipPath id="' + clip + '"><rect width="144" height="89"/></clipPath></defs>' +
      '<rect width="144" height="89" class="skin"/><g class="aging">' + INK[kind](clip) + '</g></svg>';
  }
  document.querySelectorAll('[data-specimen]').forEach(function (el) { specimen(el, el.dataset.specimen); });

  /* ---- real work on the cards: tap to see it large, then go to the original ---- */
  var zhPage = root.dataset.lang === 'zh', viewer;
  function make(tag, props, text) {
    var n = document.createElement(tag);
    for (var k in props || {}) n.setAttribute(k, props[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function media(w, big) {
    if (w.ig) return make('iframe', { src: 'https://www.instagram.com/p/' + w.ig.split('/')[1] + '/embed/', loading: big ? 'eager' : 'lazy', scrolling: big ? 'auto' : 'no', title: zhPage ? w.zh : w.en, tabindex: big ? '0' : '-1' });
    return make('img', { src: w.img, alt: zhPage ? w.zh : w.en, loading: big ? 'eager' : 'lazy', decoding: 'async' });
  }
  function view(w, from) {
    if (!viewer) {
      viewer = document.body.appendChild(make('dialog', { 'class': 'viewer' }));
      viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target.closest('[data-close]')) viewer.close(); });
      viewer.addEventListener('close', function () { viewer.textContent = ''; });
    }
    viewer.textContent = '';
    var bar = make('div', { 'class': 'viewer-b' });
    bar.append(make('a', { 'class': 'btn', target: '_blank', rel: 'noopener nofollow', href: w.ig ? 'https://www.instagram.com/p/' + w.ig.split('/')[1] + '/' : from }, w.ig ? (zhPage ? '在 Instagram 打开' : 'Open on Instagram') : (zhPage ? '去官网看' : 'See it on their site')),
      make('button', { type: 'button', 'class': 'btn solid', 'data-close': '', autofocus: '' }, zhPage ? '关闭' : 'Close'));
    viewer.append(media(w, true), bar);
    viewer.showModal();
    viewer.querySelector('[data-close]').focus(); /* not the embed: it would swallow Esc */
  }
  function shoot(box, want) {
    var list = JSON.parse(box.dataset.work), w = list.filter(function (x) { return x.s.indexOf(want) >= 0; })[0], other = !w && want;
    w = w || list[0];
    var key = w && (w.ig || w.img) + (other || '');
    if (!w || box.dataset.now === key) return;
    box.dataset.now = key;
    var art = box.querySelector('[data-specimen]'), old = box.querySelector('.shot-m');
    if (old) old.remove();
    var name = zhPage ? w.zh : w.en, b = make('button', { type: 'button', 'class': 'shot-m' + (w.ig ? ' is-ig' : ''), 'aria-label': (zhPage ? '看大图：' : 'View: ') + name }), m = media(w);
    m.addEventListener('error', function () { b.remove(); art.hidden = false; });
    b.append(m, make('span', {}, (w.flash ? (zhPage ? '图稿 · ' : 'Design · ') : '') + (w.ig ? '@' + w.ig.split('/')[0] : w.by)));
    if (other) b.append(make('em', {}, zhPage ? '其他风格的作品' : 'Work in another style'));
    b.onclick = function () { var a = box.parentNode.querySelector('.who-go a'); view(w, a ? a.href : w.img); };
    /* the drawing stays until the photo is really there, so a slow embed is never a white hole */
    art.hidden = false;
    m.addEventListener('load', function () { b.classList.add('in'); if (box.contains(b)) art.hidden = true; });
    /* Instagram lays its embed out at 326px with a 54px bar on top; fill the card with the photo alone */
    if (w.ig) { var fit = function () { var W = box.clientWidth, H = box.clientHeight, k = Math.max(W / 326, H / w.h); if (W) m.style.transform = 'translate(' + (W - 326 * k) / 2 + 'px,' + ((H - w.h * k) / 2 - 54 * k) + 'px) scale(' + k + ')'; }; fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(b); }
    box.append(b);
  }
  document.querySelectorAll('.shot').forEach(function (box) { if (!box.closest('[data-find]')) shoot(box, box.dataset.want); });

  /* ---- find an artist: style, then area. The choice lives in the address (#fine-line+penang) so it can be shared ---- */
  document.querySelectorAll('[data-find]').forEach(function (box) {
    var all = function (q) { return [].slice.call(box.querySelectorAll(q)); };
    var styles = all('[data-style]'), areas = all('[data-area]'), cards = all('.who'), style = '', area = '';
    function show(save) {
      var n = 0;
      styles.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.style === style)); });
      areas.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.area === area)); });
      cards.forEach(function (c) {
        var ok = (!style || c.dataset.styles.split(' ').indexOf(style) >= 0) && (!area || c.dataset.city === area);
        c.hidden = !ok; if (!ok) return;
        n++;
        shoot(c.querySelector('.shot'), style);
        c.querySelectorAll('[data-tag]').forEach(function (t) { var on = t.dataset.tag === style; t.classList.toggle('on', on); if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
      });
      box.querySelector('[data-n]').textContent = n;
      box.querySelector('.find-none').hidden = n > 0;
      box.querySelector('[data-clear]').hidden = !style && !area;
      if (save) history.replaceState(null, '', location.pathname + (style || area ? '#' + style + (area ? '+' + area : '') : ''));
    }
    function read() {
      var p = location.hash.slice(1).split('+');
      style = styles.some(function (b) { return b.dataset.style === p[0]; }) ? p[0] : '';
      area = areas.some(function (b) { return b.dataset.area === p[1]; }) ? p[1] || '' : '';
      show(false);
    }
    box.addEventListener('click', function (e) {
      var tag = e.target.closest('a[data-tag]');
      if (tag) { /* a tag on a card filters like the big buttons, keeping the area; tap the red one again to undo */
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        style = tag.dataset.tag === style ? '' : tag.dataset.tag;
        show(true);
        box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.style) style = b.dataset.style === style ? '' : b.dataset.style;
      else if (b.dataset.area != null) area = b.dataset.area;
      else if (b.dataset.clear != null) style = area = '';
      else if (b.dataset.any != null) area = '';
      else return;
      show(true);
    });
    addEventListener('hashchange', read);
    read();
  });

  /* ---- fresh / years later ---- */
  document.querySelectorAll('[data-age]').forEach(function (button) {
    button.addEventListener('click', function () {
      var group = button.closest('[data-age-group]');
      var aged = button.dataset.age === 'aged';
      group.classList.toggle('aged', aged);
      group.querySelectorAll('[data-age]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
    });
  });

  /* ---- copy the message or caption in the language on screen ---- */
  document.querySelectorAll('[data-copy-btn]').forEach(function (button) {
    button.addEventListener('click', function () {
      var zh = root.dataset.lang === 'zh', html = button.innerHTML;
      var pre = button.parentNode.querySelector('pre[lang="' + (zh ? 'zh-Hans' : 'en') + '"]');
      var done = function (ok) {
        button.textContent = ok ? (zh ? '已复制' : 'Copied') : (zh ? '请长按文字复制' : 'Select the text to copy');
        setTimeout(function () { button.innerHTML = html; }, 1800);
      };
      if (!navigator.clipboard) return done(false);
      navigator.clipboard.writeText(pre.textContent).then(function () { done(true); }, function () { done(false); });
    });
  });

  /* ---- reveal once in view; count-up ---- */
  function countUp(el) {
    var end = Number(el.dataset.count), start = performance.now();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = end; return; }
    (function frame(now) {
      var t = Math.min(1, (now - start) / 1100);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(frame);
    })(start);
  }
  var seen = function (el) {
    el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(countUp);
  };
  var targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { targets.forEach(seen); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { seen(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
