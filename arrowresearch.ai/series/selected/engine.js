/* Arrow Research — 'Dalal' engine: fonts, strong palettes, profile dialog, style browser. */
(function () {
  var FONTS = {
    'Inter': 'wght@400;500;600;700;800', 'Inter Tight': 'wght@400;500;600;700;800', 'Manrope': 'wght@400;500;600;700;800',
    'Archivo': 'wght@400;500;600;700;800', 'Space Grotesk': 'wght@400;500;600;700', 'Sora': 'wght@400;500;600;700',
    'DM Sans': 'opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700', 'Plus Jakarta Sans': 'wght@400;500;600;700;800',
    'Outfit': 'wght@400;500;600;700', 'Public Sans': 'wght@400;500;600;700;800', 'Montserrat': 'wght@400;500;600;700;800',
    'Hanken Grotesk': 'wght@400;500;600;700;800', 'Work Sans': 'wght@400;500;600;700', 'IBM Plex Sans': 'wght@400;500;600;700',
    'Figtree': 'wght@400;500;600;700;800', 'Libre Franklin': 'wght@400;500;600;700;800',
    'Playfair Display': 'wght@400;600;700;800', 'DM Serif Display': '', 'Fraunces': 'opsz,wght@9..144,400;9..144,600;9..144,700',
    'Source Serif 4': 'opsz,wght@8..60,400;8..60,600;8..60,700', 'Libre Caslon Text': 'wght@400;700', 'Libre Baskerville': 'wght@400;700',
    'EB Garamond': 'wght@400;600;700', 'Newsreader': 'opsz,wght@6..72,400;6..72,600;6..72,700', 'Literata': 'opsz,wght@7..72,400;7..72,600;7..72,700', 'Spectral': 'wght@400;500;600;700', 'Cormorant Garamond': 'wght@500;600;700', 'Instrument Serif': '', 'Bodoni Moda': 'opsz,wght@6..96,500;6..96,700', 'Zilla Slab': 'wght@400;500;600;700', 'Roboto Slab': 'wght@400;500;600;700', 'IBM Plex Serif': 'wght@400;500;600;700', 'IBM Plex Mono': 'wght@400;500;600', 'Barlow': 'wght@400;500;600;700', 'Barlow Condensed': 'wght@500;600;700', 'Archivo Narrow': 'wght@400;500;600;700', 'Jost': 'wght@400;500;600;700', 'Source Sans 3': 'wght@400;500;600;700', 'Lora': 'wght@400;500;600;700', 'Crimson Pro': 'wght@400;500;600;700', 'Gelasio': 'wght@400;500;600;700', 'Bricolage Grotesque': 'opsz,wght@12..96,400;12..96,600;12..96,700', 'Schibsted Grotesk': 'wght@400;500;600;700;800', 'Instrument Sans': 'wght@400;500;600;700', 'Geist': 'wght@400;500;600;700'
  };
  var SERIF = { 'Playfair Display': 1, 'DM Serif Display': 1, 'Fraunces': 1, 'Source Serif 4': 1, 'Libre Caslon Text': 1, 'Libre Baskerville': 1, 'EB Garamond': 1, 'Newsreader': 1, 'Literata': 1, 'Spectral': 1, 'Cormorant Garamond': 1, 'Instrument Serif': 1, 'Bodoni Moda': 1, 'Zilla Slab': 1, 'Roboto Slab': 1, 'IBM Plex Serif': 1, 'Lora': 1, 'Crimson Pro': 1, 'Gelasio': 1 };
  function stack(f) { return '"' + f + '", ' + (SERIF[f] ? 'Georgia, serif' : 'system-ui, -apple-system, sans-serif'); }
  var AF = window.ARROW_FONTS;
  if (AF) stack = AF.stack;
  var loaded = {};
  function loadFont(f) {
    if (!f || loaded[f]) return;
    if (window.ARROW_PACKED && (window.ARROW_PACKED.fontsEmbedded || {})[f]) { loaded[f] = true; return; }
    var href = AF ? AF.googleUrl(f) : (f in FONTS ? 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + (FONTS[f] ? ':' + FONTS[f] : '') + '&display=swap' : null);
    loaded[f] = true;
    if (!href) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.appendChild(l);
  }
  // font override chosen in the variants browser (or passed as ?fd=&ft=&fu=&fm=)
  var ovr = null, covr = null; // font and colour overrides (from the variants browser or URL)
  // a custom accent from the browser's colour picker: '#accent' (partner colour automatic: the same hue at 70% brightness, like the named accents) or '#accent/#partner' (chosen by hand, darker or lighter)
  // '#111111' or '#ffffff' for text on background h, whichever has the higher contrast ratio (WCAG relative luminance)
  function textOn(h) {
    var L = [1, 3, 5].map(function (i) { var c = parseInt(h.substr(i, 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    L = 0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2];
    return 1.05 / (L + 0.05) >= (L + 0.05) / 0.0556 ? '#ffffff' : '#111111';
  }
  function deepOf(h) { return '#' + [1, 3, 5].map(function (i) { var x = Math.round(parseInt(h.substr(i, 2), 16) * 0.7).toString(16); return x.length < 2 ? '0' + x : x; }).join(''); }
  function fontsOf(s) {
    var o = ovr || {};
    return { d: o.d || s.d, t: o.t || s.t, u: o.u || s.u, m: ovr ? (o.m || '') : (/Mono/.test(s.u) ? s.u : '') };
  }
  // ---- Cascade mark (from the brand exploration PDF) ----
  var MARK_D = 'M5.22 62.04L7.84 62.04C10.72 62.04 13.06 64.38 13.06 67.26L13.06 92.73C13.06 95.62 10.72 97.96 7.84 97.96L5.22 97.96C2.34 97.96 0.00 95.62 0.00 92.73L0.00 67.26C0.00 64.38 2.34 62.04 5.22 62.04ZM26.12 34.61C26.12 31.73 28.46 29.39 31.35 29.39L40.49 29.39C43.38 29.39 45.72 31.73 45.72 34.61L45.72 56.82C45.72 59.70 43.38 62.04 40.49 62.04L31.35 62.04C28.46 62.04 26.12 59.70 26.12 56.82L26.12 34.61ZM45.72 55.51C45.72 59.12 48.64 62.04 52.25 62.04C48.64 62.04 45.72 64.96 45.72 68.57C45.72 64.96 42.79 62.04 39.19 62.04C42.79 62.04 45.72 59.12 45.72 55.51ZM77.72 22.86C77.72 26.46 80.64 29.39 84.25 29.39C80.64 29.39 77.72 32.31 77.72 35.92C77.72 32.31 74.79 29.39 71.19 29.39C74.79 29.39 77.72 26.46 77.72 22.86ZM77.72 124.08C77.72 127.69 80.64 130.61 84.25 130.61C80.64 130.61 77.72 133.54 77.72 137.14C77.72 133.54 74.79 130.61 71.19 130.61C74.79 130.61 77.72 127.69 77.72 124.08ZM100.57 55.51C100.57 59.12 103.50 62.04 107.10 62.04C103.50 62.04 100.57 64.96 100.57 68.57C100.57 64.96 97.65 62.04 94.04 62.04C97.65 62.04 100.57 59.12 100.57 55.51ZM100.57 91.43C100.57 95.04 103.50 97.96 107.10 97.96C103.50 97.96 100.57 100.88 100.57 104.49C100.57 100.88 97.65 97.96 94.04 97.96C97.65 97.96 100.57 95.04 100.57 91.43ZM45.72 91.43C45.72 95.04 48.64 97.96 52.25 97.96C48.64 97.96 45.72 100.88 45.72 104.49C45.72 100.88 42.79 97.96 39.19 97.96C42.79 97.96 45.72 95.04 45.72 91.43ZM82.94 29.39L95.35 29.39C98.23 29.39 100.57 31.73 100.57 34.61L100.57 56.82C100.57 59.70 98.23 62.04 95.35 62.04L82.94 62.04C80.05 62.04 77.72 59.70 77.72 56.82L77.72 34.61C77.72 31.73 80.05 29.39 82.94 29.39ZM58.12 5.22C58.12 2.34 60.46 0.00 63.35 0.00L72.49 0.00C75.38 0.00 77.72 2.34 77.72 5.22L77.72 24.16C77.72 27.05 75.38 29.39 72.49 29.39L63.35 29.39C60.46 29.39 58.12 27.05 58.12 24.16L58.12 5.22ZM58.12 135.84C58.12 132.95 60.46 130.61 63.35 130.61L72.49 130.61C75.38 130.61 77.72 132.95 77.72 135.84L77.72 154.78C77.72 157.66 75.38 160.00 72.49 160.00L63.35 160.00C60.46 160.00 58.12 157.66 58.12 154.78L58.12 135.84ZM45.72 67.26C45.72 64.38 48.05 62.04 50.94 62.04L63.35 62.04C66.23 62.04 68.57 64.38 68.57 67.26L68.57 92.73C68.57 95.62 66.23 97.96 63.35 97.96L50.94 97.96C48.05 97.96 45.72 95.62 45.72 92.73L45.72 67.26ZM105.80 62.04L121.47 62.04C124.36 62.04 126.70 64.38 126.70 67.26L126.70 92.73C126.70 95.62 124.36 97.96 121.47 97.96L105.80 97.96C102.91 97.96 100.57 95.62 100.57 92.73L100.57 67.26C100.57 64.38 102.91 62.04 105.80 62.04ZM26.12 103.18C26.12 100.30 28.46 97.96 31.35 97.96L40.49 97.96C43.38 97.96 45.72 100.30 45.72 103.18L45.72 125.39C45.72 128.27 43.38 130.61 40.49 130.61L31.35 130.61C28.46 130.61 26.12 128.27 26.12 125.39L26.12 103.18ZM82.94 97.96L95.35 97.96C98.23 97.96 100.57 100.30 100.57 103.18L100.57 125.39C100.57 128.27 98.23 130.61 95.35 130.61L82.94 130.61C80.05 130.61 77.72 128.27 77.72 125.39L77.72 103.18C77.72 100.30 80.05 97.96 82.94 97.96Z';
  function svgUri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  var MARK_URI = svgUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 126.7 160'><path d='" + MARK_D + "'/></svg>");
  function patternUri(c) {
    return svgUri("<svg xmlns='http://www.w3.org/2000/svg' width='64' height='81' viewBox='-40 -25 206.7 260'><path fill='" + c + "' fill-opacity='.16' d='" + MARK_D + "'/></svg>");
  }

  var MARK_WHITE = svgUri("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 126.7 160'><path fill='white' d='" + MARK_D + "'/></svg>");

  // Strong accents: accent, deeper shade (hover and alternate blocks)
  var C = {
    red: ['#b3172b', '#7f0f1e'], oxblood: ['#8e1f2f', '#5e1220'], crimson: ['#c8102e', '#8a0b20'], iris: ['#4b34cf', '#2c1d8a'],
    cobalt: ['#1f4fd1', '#14348f'], navy: ['#1d3a8a', '#12265e'], teal: ['#0b7a75', '#07514e'], green: ['#1f7a4a', '#135232'],
    emerald: ['#0f8a5f', '#0a5c3f'], petrol: ['#155e75', '#0d3f50'], orange: ['#e0601a', '#a9440f'], violet: ['#6a3fd1', '#45289a'],
    rust: ['#b8471f', '#7f2f13']
  };
  var BASES = {
    white: { bg: '#ffffff', alt: '#f2f3f5', ink: '#111318', muted: '#565b65', rule: '#e1e3e7' },
    cool:  { bg: '#ffffff', alt: '#eef1f5', ink: '#0f1720', muted: '#526070', rule: '#dde3ea' },
    warm:  { bg: '#ffffff', alt: '#f3f2f0', ink: '#16130f', muted: '#5d5850', rule: '#e4e1dc' }
  };
  var VARS = { d: 1, t: 1, u: 1, n: 1, c: 1, b: 1, vars: 1, desc: 1, fs: 1, ts: 1, lh: 1, h1w: 1, dw: 1, ht: 1, hs: 1, hi: 1 };
  var P = window.PRESETS, S = P.list, KEY = 'arrow-' + P.key, root = document.documentElement, current = 0, attrsSet = {};

  function apply(i) {
    var s = S[i], c = C[s.c] || ['#8e1f2f', '#5e1220'], b = BASES[s.b || 'white'], v = root.style, k;
    var F = fontsOf(s);
    [F.d, F.t, F.u, F.m].forEach(loadFont);
    v.setProperty('--bg', b.bg); v.setProperty('--alt', b.alt); v.setProperty('--ink', b.ink); v.setProperty('--muted', b.muted); v.setProperty('--rule', b.rule);
    v.setProperty('--accent', c[0]); v.setProperty('--deep', c[1]);
    ['--band','--on-band','--hl','--on','--on-deep','--markw','--lab-case','--lab-track'].forEach(function (x) { v.removeProperty(x); });
    if (s.vars) for (k in s.vars) v.setProperty('--' + k, s.vars[k]);
    var AC = window.ARROW_COLOURS, ca = covr && AC && (/^#[0-9a-f]{6}(\/#[0-9a-f]{6})?$/i.test(covr.a || '') ? ['Custom', covr.a.substr(0, 7), covr.a.substr(8) || deepOf(covr.a)] : AC.accents[covr.a]), cp = covr && AC && AC.pages[covr.p];
    if (ca) {
      // text on the accent, on its partner colour and on bands: black or white, whichever contrasts more (a light accent or partner gets black text)
      v.setProperty('--accent', ca[1]); v.setProperty('--deep', ca[2]); v.setProperty('--hl', ca[1]); v.setProperty('--on', textOn(ca[1])); v.setProperty('--on-deep', textOn(ca[2]));
      if (s.vars && s.vars.band) { v.setProperty('--band', ca[2]); v.setProperty('--on-band', textOn(ca[2])); }
    }
    if (cp) { v.setProperty('--bg', cp[1]); v.setProperty('--alt', cp[2]); v.setProperty('--ink', cp[3]); v.setProperty('--muted', cp[4]); v.setProperty('--rule', cp[5]); }
    v.setProperty('--display', stack(F.d)); v.setProperty('--text', stack(F.t)); v.setProperty('--ui', stack(F.u));
    if (F.m) v.setProperty('--mono', stack(F.m)); else v.removeProperty('--mono');
    v.setProperty('--ts', (s.ts || 1.0625) + 'rem'); v.setProperty('--lh', s.lh || 1.6);
    v.setProperty('--h1w', s.h1w || 800); v.setProperty('--dw', s.dw || 700);
    if (ovr && AF && AF.single && AF.single(F.d)) { v.setProperty('--h1w', 400); v.setProperty('--dw', 400); } // single-weight heading font: no faux bold
    v.setProperty('--ht', s.ht || '-0.025em');
    v.setProperty('--hs', s.hs || 1); v.setProperty('--hi', s.hi ? 'italic' : 'normal');
    v.setProperty('--mark-uri', MARK_URI); v.setProperty('--mark-white', MARK_WHITE);
    for (k in attrsSet) root.removeAttribute('data-' + k);
    attrsSet = {};
    for (k in s) if (!VARS[k] && s[k] !== '' && s[k] != null) { root.setAttribute('data-' + k, s[k]); attrsSet[k] = 1; }
    current = i;
    if (!window.ARROW_PACKED) { try { localStorage.setItem(KEY, i); } catch (e) {} }
    // tell the variants browser what is actually shown (for the brand comparison page)
    if (window.parent !== window) {
      var st = { name: s.n, display: F.d, h1w: getComputedStyle(root).getPropertyValue('--h1w').trim() };
      ['accent', 'deep', 'bg', 'alt', 'ink', 'muted'].forEach(function (x) { st[x] = v.getPropertyValue('--' + x).trim(); });
      try { window.parent.postMessage({ arrowState: st }, '*'); } catch (e) {}
    }
  }
  var qs = new URLSearchParams(location.search), q = parseInt(qs.get('s'), 10);
  if (qs.get('fd') || qs.get('ft') || qs.get('fu')) ovr = { d: qs.get('fd') || '', t: qs.get('ft') || '', u: qs.get('fu') || '', m: qs.get('fm') || '' };
  if (qs.get('ca') || qs.get('cp')) covr = { a: qs.get('ca') || '', p: qs.get('cp') || '' };
  var PK = window.ARROW_PACKED; // set in a packaged single-file page
  if (PK) { current = PK.s; ovr = PK.ovr || null; covr = PK.covr || null; }
  else if (q >= 1 && q <= S.length) current = q - 1;
  else { try { var sv = parseInt(localStorage.getItem(KEY), 10); if (sv >= 0 && sv < S.length) current = sv; } catch (e) {} }
  apply(current);

  /* No. 35 (copy '2'): centre the hero buttons between the right edge of the headline text and the right margin */
  function placeHeroActions() {
    var acts = document.querySelector('.hero .hero-actions'), h1 = document.querySelector('.hero h1'), box = document.querySelector('.hero .hero-in');
    if (!acts || !h1 || !box) return;
    acts.style.marginLeft = '';
    if (root.getAttribute('data-copy') !== '2' || root.getAttribute('data-hero') !== 'compact' || window.innerWidth < 1000) return;
    var rg = document.createRange(); rg.selectNodeContents(h1);
    var rs = rg.getClientRects(), tr = 0, i;
    for (i = 0; i < rs.length; i++) if (rs[i].width > 0) tr = Math.max(tr, rs[i].right);
    var tg = document.querySelector('.hero .tagline');
    if (tg && tg.getClientRects().length) { rg.selectNodeContents(tg); rs = rg.getClientRects(); for (i = 0; i < rs.length; i++) if (rs[i].width > 0) tr = Math.max(tr, rs[i].right); }
    var b = box.getBoundingClientRect(), cr = b.right - parseFloat(getComputedStyle(box).paddingRight);
    var a = acts.getBoundingClientRect(), base = a.left - parseFloat(getComputedStyle(acts).marginLeft);
    acts.style.marginLeft = Math.round((tr + cr) / 2 - a.width / 2 - base) + 'px';
  }
  var placeT;
  function schedulePlace() { clearTimeout(placeT); placeT = setTimeout(placeHeroActions, 0); }
  window.addEventListener('resize', schedulePlace);
  window.addEventListener('load', function () { schedulePlace(); setTimeout(placeHeroActions, 300); setTimeout(placeHeroActions, 1200); });
  if (document.fonts) { if (document.fonts.ready) document.fonts.ready.then(schedulePlace); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', schedulePlace); }
  var _apply = apply; apply = function (i) { _apply(i); schedulePlace(); };

  /* ---- Package: build one self-contained HTML file of this variant with the current fonts and colours ---- */
  function loadPkgData(cb) {
    if (window.ARROW_PKG) return cb();
    var sc = document.createElement('script');
    sc.src = 'package-data.js?t=' + Date.now();
    sc.onload = function () { cb(window.ARROW_PKG ? null : 'package-data.js is empty'); };
    sc.onerror = function () { cb('package-data.js not found: run build_package_data.py'); };
    document.head.appendChild(sc);
  }
  function b64(buf) {
    var bytes = new Uint8Array(buf), out = '', i, n = 0x8000;
    for (i = 0; i < bytes.length; i += n) out += String.fromCharCode.apply(null, bytes.subarray(i, i + n));
    return btoa(out);
  }
  function embedGoogleFonts(fams) {
    var embedded = {}, css = [];
    return Promise.all(fams.map(function (f) {
      var u = AF && AF.googleUrl(f);
      if (!u) return null;
      return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
        var blocks = [], re = /\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g, m;
        while ((m = re.exec(t))) if (m[1] === 'latin') blocks.push(m[2]);
        if (!blocks.length) blocks = t.match(/@font-face\s*\{[^}]*\}/g) || [];
        return Promise.all(blocks.map(function (b) {
          var mu = b.match(/url\(([^)]+)\)/);
          if (!mu) return b;
          return fetch(mu[1]).then(function (r) { return r.arrayBuffer(); }).then(function (buf) { return b.replace(mu[1], 'data:font/woff2;base64,' + b64(buf)); });
        })).then(function (bs) { css.push(bs.join('\n')); embedded[f] = 1; });
      }).catch(function () { /* left as a Google Fonts link */ });
    })).then(function () { return { css: css.join('\n'), embedded: embedded }; });
  }
  function packPage(id, target) {
    function reply(o) { o.arrowPackaged = id; try { target.postMessage(o, '*'); } catch (e) {} }
    loadPkgData(function (err) {
      if (err) return reply({ error: err });
      var D = window.ARROW_PKG, F = fontsOf(S[current]), used = [F.d, F.t, F.u, F.m].filter(Boolean);
      embedGoogleFonts(used.filter(function (f, i) { return used.indexOf(f) === i; })).then(function (G) {
        function esc(t) { return t.replace(/<\/script/gi, '<\\/script'); }
        var local = { 'Geist': /Geist/, 'Season Mix': /SeasonMix/, 'Season Sans': /SeasonSans/ };
        var css = D.css.replace(/url\((fonts\/[^)]+)\)/g, function (m, r) {
          var need = used.some(function (f) { return local[f] && local[f].test(r); });
          return need && D.files[r] ? 'url(' + D.files[r] + ')' : m;
        });
        var html = D.html.replace(/(src|href)="((?:img|logos)\/[^"]+|cascade\.svg)"/g, function (m, a, r) { return D.files[r] ? a + '="' + D.files[r] + '"' : m; });
        var cfg = { s: current, ovr: ovr, covr: covr, fontsEmbedded: G.embedded, name: S[current].n, built: D.built };
        html = html.replace('<link rel="stylesheet" href="style.css">',
          '<style>\n' + css + '\n.packed .switcher, .packed .gallery { display: none !important; }\n</style>' + (G.css ? '\n<style>\n' + G.css + '\n</style>' : ''));
        html = html.replace('<script src="presets.js"></script>', '<script>window.ARROW_PACKED = ' + JSON.stringify(cfg) + '; document.documentElement.classList.add("packed");</script>\n<script>' + esc(D.js.presets) + '</script>');
        ['fonts', 'colours', 'engine'].forEach(function (k) { html = html.replace('<script src="' + k + '.js"></script>', '<script>' + esc(D.js[k]) + '</script>'); });
        html = html.replace('<!doctype html>', '<!doctype html>\n<!-- Arrow Research, Main no. ' + (current + 1) + ' (' + S[current].n + '), packaged ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' -->');
        reply({ html: html });
      });
    });
  }

  var favs = {};
  try { favs = JSON.parse(localStorage.getItem(KEY + '-favs') || '{}') || {}; } catch (e) {}
  function saveFavs() { try { localStorage.setItem(KEY + '-favs', JSON.stringify(favs)); } catch (e) {} }
  function describe(s) { var F = fontsOf(s); return [s.desc || '', F.d + (F.t !== F.d ? ' + ' + F.t : '')].filter(Boolean).join(' · '); }
  function colourQuery() { return covr ? '&ca=' + encodeURIComponent(covr.a || '') + '&cp=' + encodeURIComponent(covr.p || '') : ''; }
  function fontQuery() { return colourQuery() + (ovr ? '&fd=' + encodeURIComponent(ovr.d) + '&ft=' + encodeURIComponent(ovr.t) + '&fu=' + encodeURIComponent(ovr.u) + '&fm=' + encodeURIComponent(ovr.m || '') : ''); }

  document.addEventListener('DOMContentLoaded', function () {
    var $ = function (id) { return document.getElementById(id); };

    /* ---- Profile dialog ---- */
    var dlg = $('profile'), people = Array.prototype.slice.call(document.querySelectorAll('.person')), at = 0;
    function show(i) {
      at = (i + people.length) % people.length;
      var p = people[at], img = p.querySelector('img');
      // phones use a wider version of the photo (background extended, face smaller); laptops use the original
      // (not in landscape, .pf-land, where the photo sits beside the text as on laptops)
      var pfi = dlg.querySelector('.pf-img'), wide = img.getAttribute('data-pf-src'), phone = window.innerWidth < 900 && !dlg.classList.contains('pf-land');
      // show the band empty (stone) until this person's photo has loaded, then fade it in; never the previous person's photo
      var want = (phone && wide) ? wide : img.getAttribute('src');
      if (pfi.dataset.want !== want) {
        pfi.dataset.want = want;
        pfi.classList.add('pf-loading');
        pfi.onload = pfi.onerror = function () { if (pfi.dataset.want === want) pfi.classList.remove('pf-loading'); };
        pfi.src = want;
        if (pfi.complete && pfi.naturalWidth) pfi.classList.remove('pf-loading');
      }
      pfi.alt = img.alt;
      pfi.style.objectPosition = (phone && wide) ? '50% 35%' : '';
      dlg.querySelector('.pf-name').textContent = p.querySelector('h3').textContent;
      dlg.querySelector('.pf-role').textContent = p.querySelector('.role').textContent;
      dlg.querySelector('.pf-bio').innerHTML = p.querySelector('.bio').innerHTML;
      var pl = p.querySelector('.p-links'); dlg.querySelector('.pf-links').innerHTML = pl ? pl.innerHTML : '';
    }
    people.forEach(function (p, i) {
      p.addEventListener('click', function () { var opening = !dlg.open; if (opening) fitPhonePopup(); show(i); if (opening) { dlg.showModal(); root.classList.add('pf-open'); } });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.click(); } });
    });
    // phones: download the pop-up photos in the background once the page has loaded, so pop-ups open instantly
    window.addEventListener('load', function () {
      if (window.innerWidth >= 900) return;
      setTimeout(function () {
        window.pfPreloaded = people.map(function (p) {
          var src = p.querySelector('img').getAttribute('data-pf-src');
          if (!src) return null;
          var im = new Image(); im.decoding = 'async'; im.src = src; return im;
        });
      }, 600);
    });
    // phones (option A): one pop-up size for everyone, from the screen height with the browser bars showing (svh), so it
    // looks the same whether or not the bars are visible; 16px clear above and below. The text area is fixed at what the
    // longest bio needs (--pf-text); the photo band takes the rest, so the photo can never squeeze the text.
    function smallViewportHeight() {
      var p = document.createElement('div');
      p.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none';
      document.body.appendChild(p); var hh = p.getBoundingClientRect().height; document.body.removeChild(p);
      return hh || window.innerHeight;
    }
    // the text block the longest bio needs, measured off-screen at a given text width (normal or compact text)
    function measure(compact, width, inLand) {
      var box = document.createElement('div');
      box.className = 'profile' + (inLand ? ' pf-land' : '') + (compact ? ' pf-compact' : ''); box.setAttribute('aria-hidden', 'true');
      box.style.cssText = 'position:fixed;left:-9999px;top:0;display:block;visibility:hidden;height:auto;max-height:none;box-shadow:none';
      box.innerHTML = '<div class="pf-in" style="' + (inLand ? 'display:block' : 'grid-template-rows:0 auto') + '"><div class="pf-text"><h3 class="pf-name"></h3><p class="pf-role"></p><div class="pf-bio" style="overflow:visible;flex:none"></div><div class="pf-nav"><button type="button">x</button></div></div></div>';
      box.style.width = width + 'px';
      document.body.appendChild(box);
      var t = box.querySelector('.pf-text'), need = 0;
      people.forEach(function (p) {
        box.querySelector('.pf-name').textContent = p.querySelector('h3').textContent;
        box.querySelector('.pf-role').textContent = p.querySelector('.role').textContent;
        box.querySelector('.pf-bio').innerHTML = p.querySelector('.bio').innerHTML;
        need = Math.max(need, t.getBoundingClientRect().height);
      });
      document.body.removeChild(box);
      return need + 8;
    }
    function fitPhonePopup() {
      var svh = smallViewportHeight();
      // landscape screens too short for the laptop pop-up (e.g. phones turned sideways): photo beside the text (.pf-land)
      var land = window.innerWidth > svh && (window.innerWidth < 900 || svh < 592);
      dlg.classList.toggle('pf-land', land);
      ['--pf-h', '--pf-text', '--pf-w', '--pf-photo'].forEach(function (x) { dlg.style.removeProperty(x); });
      if (!land && window.innerWidth >= 900) { dlg.classList.remove('pf-compact', 'pf-tall'); return; }
      dlg.classList.remove('pf-tall');
      if (land) {
        // as large as the screen allows (up to the laptop size); the photo column starts at the portrait's 4:5 width and
        // narrows (trimming the sides) only if the longest bio wouldn't otherwise fit beside it
        var LH = Math.floor(Math.min(560, svh - 32)), LW = Math.floor(Math.min(900, window.innerWidth - 32));
        var photo = Math.round(LH * 0.8), lc = false;
        if (measure(false, LW - photo, true) > LH) {
          lc = true;
          while (measure(true, LW - photo, true) > LH && photo > Math.round(LH * 0.5)) photo -= 16;
        }
        dlg.classList.toggle('pf-compact', lc);
        dlg.style.setProperty('--pf-h', LH + 'px'); dlg.style.setProperty('--pf-w', LW + 'px'); dlg.style.setProperty('--pf-photo', photo + 'px');
        return;
      }
      var H = Math.floor(Math.min(720, svh - 32)), bandW = Math.min(560, window.innerWidth - 28);
      // normal text if that leaves at least 140px of photo, otherwise slightly smaller text
      var need = measure(false, bandW), compact = H - need < 140;
      if (compact) need = measure(true, bandW);
      dlg.classList.toggle('pf-compact', compact);
      dlg.style.setProperty('--pf-h', H + 'px');
      dlg.style.setProperty('--pf-text', Math.ceil(need) + 'px');
      // the wide phone photos are 3:2; if the band is proportionally taller, don't zoom in (faces would grow): see .pf-tall
      var bandH = H - Math.ceil(need);
      dlg.classList.toggle('pf-tall', bandH > bandW / 1.5);
    }
    // recompute only when the width changes (rotation), not when the browser bars come and go; re-show the person so
    // the right photo (wide band or portrait) is used for the new layout
    var pfW = window.innerWidth;
    window.addEventListener('resize', function () { if (window.innerWidth !== pfW) { pfW = window.innerWidth; if (dlg.open) { fitPhonePopup(); show(at); } } });
    dlg.querySelector('.pf-close').onclick = function () { dlg.close(); };
    dlg.querySelector('.pf-prev').onclick = function () { show(at - 1); };
    dlg.querySelector('.pf-next').onclick = function () { show(at + 1); };
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { root.classList.remove('pf-open'); if (people[at]) people[at].focus(); });

    /* ---- Research filters, "show all" and area links (restructured page only; inert elsewhere) ---- */
    (function () {
      var list = document.querySelector('.pubs'), bar = document.querySelector('.pub-filters');
      if (!list || !bar) return;
      var items = Array.prototype.slice.call(list.children), LIMIT = 8, active = 'All';
      var order = ['All'], counts = { All: items.length };
      Array.prototype.forEach.call(document.querySelectorAll('.areas li[data-tag]'), function (a) { var t = a.dataset.tag; if (order.indexOf(t) < 0) { order.push(t); counts[t] = 0; } });
      // research areas merged into the Research section (data-resmerge): the tabs and item labels use each area's full
      // title, and the selected area's description appears under the tabs; the separate Research areas section is hidden
      var merge = root.hasAttribute('data-resmerge'), title = { All: 'All' }, desc = {};
      Array.prototype.forEach.call(document.querySelectorAll('.areas li[data-tag]'), function (a) {
        title[a.dataset.tag] = a.querySelector('h3').textContent.trim(); desc[a.dataset.tag] = a.querySelector('p').textContent.trim();
      });
      items.forEach(function (li) { var c = li.querySelector('.cat'), t = c ? c.textContent.trim() : ''; li.dataset.tag = t; if (t in counts) counts[t]++; if (merge && c && title[t]) c.textContent = title[t]; });
      order = order.filter(function (t) { return counts[t] > 0; });
      bar.innerHTML = order.map(function (t) { return '<button type="button" data-f="' + t + '" aria-pressed="' + (t === 'All') + '">' + (merge ? title[t] : t) + '<span class="n">' + counts[t] + '</span></button>'; }).join('');
      var areaDesc = document.createElement('p'); areaDesc.className = 'pub-area-desc'; areaDesc.hidden = true;
      bar.parentNode.insertBefore(areaDesc, bar.nextSibling);
      var more = document.createElement('p'); more.className = 'pub-more v2-only';
      more.innerHTML = '<button type="button" class="button">Show all ' + items.length + ' research items</button>';
      list.parentNode.insertBefore(more, list.nextSibling);
      function render() {
        var shown = 0;
        items.forEach(function (li) {
          var out = active !== 'All' && li.dataset.tag !== active;
          li.classList.toggle('is-out', out);
          li.classList.toggle('is-extra', !out && active === 'All' && shown >= LIMIT);
          if (!out) shown++;
        });
        Array.prototype.forEach.call(bar.children, function (b) { b.setAttribute('aria-pressed', b.dataset.f === active); });
        areaDesc.textContent = merge && active !== 'All' ? (desc[active] || '') : ''; areaDesc.hidden = !areaDesc.textContent;
        more.hidden = active !== 'All' || list.classList.contains('show-all') || items.length <= LIMIT;
      }
      bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { active = b.dataset.f; render(); } });
      more.querySelector('button').onclick = function () { list.classList.add('show-all'); render(); };
      Array.prototype.forEach.call(document.querySelectorAll('.areas li[data-tag]'), function (a) {
        a.tabIndex = 0;
        function goArea() {
          if (root.dataset.struct !== 'v2') return;
          active = counts[a.dataset.tag] ? a.dataset.tag : 'All'; render();
          document.getElementById('research').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        }
        a.addEventListener('click', goArea);
        a.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); goArea(); } });
      });
      render();
    })();

    /* ---- Style browser ---- */
    var gallery = $('gallery'), grid = $('gallery-grid'), favOnly = $('fav-only');
    if ($('g-count')) $('g-count').textContent = S.length;
    document.title = 'Arrow Research · ' + P.title;
    function label() {
      var s = S[current];
      $('sw-num').textContent = (current + 1) + '/' + S.length;
      $('sw-title').textContent = s.n;
      $('sw-fonts').textContent = describe(s);
      $('sw-fav').innerHTML = favs[current] ? '&#9733;' : '&#9734;';
      $('sw-fav').className = favs[current] ? 'on' : '';
      if (!PK) history.replaceState(null, '', '?s=' + (current + 1) + fontQuery() + location.hash);
    }
    function go(i) { ovr = null; covr = null; apply((i + S.length) % S.length); label(); if (!gallery.hidden) build(); }
    // live font changes from the variants browser
    window.addEventListener('message', function (e) {
      if (!e.data) return;
      if ('arrowPackage' in e.data) { packPage(e.data.arrowPackage, e.source || parent); return; }
      if ('arrowFonts' in e.data) ovr = e.data.arrowFonts || null;
      else if ('arrowColours' in e.data) covr = e.data.arrowColours || null;
      else return;
      apply(current); label();
    });
    function build() {
      grid.innerHTML = '';
      S.forEach(function (s, i) {
        if (favOnly.checked && !favs[i]) return;
        [s.d].forEach(loadFont);
        var c = C[s.c] || ['#8e1f2f', '#5e1220'], vv = s.vars || {}; c = [vv.accent || c[0], vv.deep || c[1]]; var el = document.createElement('button'), fd = stack(s.d).replace(/"/g, "'");
        var solidHero = /block|split/.test(s.hero), navSolid = s.nav === 'solid';
        el.className = 'card' + (i === current ? ' current' : '');
        el.innerHTML =
          '<span class="c-nav" style="font-family:' + fd + ';background:' + (navSolid ? c[0] : '#fff') + ';color:' + (navSolid ? '#fff' : '#111') + (s.nav === 'top' ? ';border-top:4px solid ' + c[0] : '') + '">' +
          '<svg style="fill:' + (navSolid ? '#fff' : c[0]) + '"><use href="#cascade"/></svg>Arrow Research</span>' +
          '<span class="c-in" style="background:' + (s.hero === 'block' ? c[0] : '#fff') + ';color:' + (s.hero === 'block' ? '#fff' : '#111') + '">' +
          '<svg class="c-mark" style="fill:' + (s.hero === 'block' ? '#fff' : c[0]) + '"><use href="#cascade"/></svg>' +
          '<span class="c-h1" style="font-family:' + fd + ';font-weight:' + (s.h1w || 800) + ';letter-spacing:' + (s.ht || '-0.025em') + '">Aiming for better futures.</span></span>' +
          (s.stats ? '<span class="c-stats" style="background:' + (s.stats === 'line' ? '#eee' : s.stats === 'deep' ? c[1] : c[0]) + '"></span>' : '') +
          '<span class="c-meta"><b>' + (i + 1) + ' · ' + s.n + '</b>' + (favs[i] ? ' <span class="c-star">&#9733;</span>' : '') + '<br>' + describe(s) + '</span>';
        el.addEventListener('click', function () { go(i); gallery.hidden = true; window.scrollTo(0, 0); });
        grid.appendChild(el);
      });
      if (!grid.children.length) grid.innerHTML = '<p style="opacity:.6">No favourites yet. Press F (or ☆) on a style you like.</p>';
    }
    function toggleGallery(show) {
      gallery.hidden = show === undefined ? !gallery.hidden : !show;
      if (!gallery.hidden) { build(); var cur = grid.querySelector('.current'); if (cur) cur.scrollIntoView({ block: 'center' }); }
    }
    function toggleFav() { if (favs[current]) delete favs[current]; else favs[current] = 1; saveFavs(); label(); if (!gallery.hidden) build(); }
    $('sw-prev').onclick = function () { go(current - 1); };
    $('sw-next').onclick = function () { go(current + 1); };
    $('sw-name').onclick = function () { toggleGallery(); };
    $('sw-fav').onclick = toggleFav;
    $('gallery-close').onclick = function () { toggleGallery(false); };
    favOnly.onchange = build;
    document.addEventListener('keydown', function (e) {
      if (PK || e.metaKey || e.ctrlKey || e.altKey || dlg.open) return;
      if (e.key === 'ArrowRight') go(current + 1);
      else if (e.key === 'ArrowLeft') go(current - 1);
      else if (e.key === 'g' || e.key === 'G') toggleGallery();
      else if (e.key === 'f' || e.key === 'F') toggleFav();
      else if (e.key === 'Escape') toggleGallery(false);
      else return;
      e.preventDefault();
    });
    label();
    if (location.hash === '#styles') toggleGallery(true);
    if (location.hash === '#profile') people[0].click();

    // anchor offset: keep scroll-padding equal to the sticky bar's height (measured with the phone menu closed)
    var barEl = document.querySelector('.nav');
    if (barEl) {
      var setNavH = function () { if (!root.classList.contains('nav-open')) root.style.setProperty('--navh', barEl.offsetHeight + 'px'); };
      setNavH();
      if (window.ResizeObserver) new ResizeObserver(setNavH).observe(barEl);
      window.addEventListener('resize', setNavH);
      window.addEventListener('load', setNavH);
    }

    // phone menu (shown by CSS only where data-phonenav="menu", at phone widths)
    var navBtn = document.querySelector('.nav-menu'), navBar = document.querySelector('.nav');
    if (navBtn && navBar) {
      var setNav = function (open) {
        root.classList.toggle('nav-open', open);
        // while the menu is open, Tab stays in the bar: the page behind can't be reached
        Array.prototype.forEach.call(document.querySelectorAll('main, .site-footer'), function (el) { el.inert = open; });
        navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      };
      navBtn.addEventListener('click', function () { setNav(!root.classList.contains('nav-open')); });
      Array.prototype.forEach.call(navBar.querySelectorAll('nav a'), function (a) { a.addEventListener('click', function () { setNav(false); }); });
      document.addEventListener('click', function (e) { if (root.classList.contains('nav-open') && !navBar.contains(e.target)) setNav(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('nav-open')) { setNav(false); navBtn.focus(); } });
      window.addEventListener('resize', function () { if (window.innerWidth > 640) setNav(false); });
    }
  });
})();
