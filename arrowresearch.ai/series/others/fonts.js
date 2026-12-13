/* Font options for the Main series: used by the variants browser (dropdowns) and by engine.js (loading).
   Roles: d = headings, t = body text, u = labels / navigation / buttons, m = mono details
   (research dates and tags, small uppercase labels). m = '' means "same as labels". */
(function () {
  // Local brand fonts (from arrowresearch.ai), declared with @font-face in style.css
  var LOCAL = { 'Season Mix': 1, 'Season Sans': 1, 'Geist': 1, 'System mono': 1 };
  // Google Fonts axes to request
  var GOOGLE = {
    'Inter': 'wght@400;500;600;700;800', 'Inter Tight': 'wght@400;500;600;700;800', 'Manrope': 'wght@400;500;600;700;800',
    'Archivo': 'wght@400;500;600;700;800', 'Space Grotesk': 'wght@400;500;600;700', 'Public Sans': 'wght@400;500;600;700;800',
    'Hanken Grotesk': 'wght@400;500;600;700;800', 'IBM Plex Sans': 'wght@400;500;600;700', 'Libre Franklin': 'wght@400;500;600;700;800',
    'Source Sans 3': 'wght@400;500;600;700', 'Instrument Sans': 'wght@400;500;600;700', 'Schibsted Grotesk': 'wght@400;500;600;700;800',
    'Bricolage Grotesque': 'opsz,wght@12..96,400;12..96,600;12..96,700', 'Jost': 'wght@400;500;600;700', 'Barlow': 'wght@400;500;600;700',
    'Barlow Condensed': 'wght@500;600;700', 'Archivo Narrow': 'wght@400;500;600;700', 'DM Sans': 'opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700',
    'Figtree': 'wght@400;500;600;700;800',
    'Source Serif 4': 'opsz,wght@8..60,400;8..60,600;8..60,700', 'Newsreader': 'opsz,wght@6..72,400;6..72,600;6..72,700',
    'Literata': 'opsz,wght@7..72,400;7..72,600;7..72,700', 'Fraunces': 'opsz,wght@9..144,400;9..144,600;9..144,700',
    'EB Garamond': 'wght@400;600;700', 'Libre Caslon Text': 'wght@400;700', 'Libre Baskerville': 'wght@400;700',
    'Spectral': 'wght@400;500;600;700', 'Instrument Serif': '', 'Cormorant Garamond': 'wght@500;600;700', 'Bodoni Moda': 'opsz,wght@6..96,500;6..96,700',
    'Zilla Slab': 'wght@400;500;600;700', 'Roboto Slab': 'wght@400;500;600;700', 'IBM Plex Serif': 'wght@400;500;600;700',
    'Lora': 'wght@400;500;600;700', 'Crimson Pro': 'wght@400;500;600;700', 'Gelasio': 'wght@400;500;600;700', 'Playfair Display': 'wght@400;600;700;800',
    'Geist Mono': 'wght@400;500;600', 'IBM Plex Mono': 'wght@400;500;600', 'JetBrains Mono': 'wght@400;500;600',
    'DM Mono': 'wght@400;500', 'Space Mono': 'wght@400;700',
    // added: wider choice
    'Work Sans': 'wght@400;500;600;700', 'Albert Sans': 'wght@400;500;600;700', 'Onest': 'wght@400;500;600;700', 'Plus Jakarta Sans': 'wght@400;500;600;700',
    'Sora': 'wght@400;500;600;700', 'Outfit': 'wght@400;500;600;700', 'Red Hat Display': 'wght@400;500;600;700', 'Red Hat Text': 'wght@400;500;600;700',
    'Fira Sans': 'wght@400;500;600;700', 'Mona Sans': 'wght@400;500;600;700', 'Funnel Sans': 'wght@400;500;600;700', 'Funnel Display': 'wght@400;500;600;700',
    'Rethink Sans': 'wght@400;500;600;700', 'Familjen Grotesk': 'wght@400;500;600;700', 'Karla': 'wght@400;500;600;700', 'Chivo': 'wght@400;500;600;700',
    'Epilogue': 'wght@400;500;600;700', 'Golos Text': 'wght@400;500;600;700', 'Be Vietnam Pro': 'wght@400;500;600;700', 'Wix Madefor Text': 'wght@400;500;600;700',
    'Wix Madefor Display': 'wght@400;500;600;700', 'Geologica': 'wght@400;500;600;700', 'Sofia Sans': 'wght@400;500;600;700', 'Overpass': 'wght@400;500;600;700',
    'Noto Sans': 'wght@400;500;600;700', 'Lexend': 'wght@400;500;600;700', 'Merriweather': 'wght@400;500;600;700', 'Bitter': 'wght@400;500;600;700',
    'Roboto Serif': 'wght@400;500;600;700', 'Petrona': 'wght@400;500;600;700', 'Brygada 1918': 'wght@400;500;600;700', 'Alegreya': 'wght@400;500;600;700',
    'Libre Bodoni': 'wght@400;500;600;700', 'Besley': 'wght@400;500;600;700', 'Domine': 'wght@400;500;600;700', 'Vollkorn': 'wght@400;500;600;700',
    'Aleo': 'wght@400;500;600;700', 'Faustina': 'wght@400;500;600;700', 'Noto Serif': 'wght@400;500;600;700', 'Noto Serif Display': 'wght@400;500;600;700',
    'Ibarra Real Nova': 'wght@400;500;600;700', 'PT Serif': 'wght@400;700', 'Arvo': 'wght@400;700', 'Cardo': 'wght@400;700',
    'Crimson Text': 'wght@400;600;700', 'Noticia Text': 'wght@400;700', 'Old Standard TT': 'wght@400;700', 'DM Serif Display': '',
    'DM Serif Text': '', 'Young Serif': '', 'Gloock': '', 'Hedvig Letters Serif': '',
    'Roboto Mono': 'wght@400;500;600;700', 'Fira Code': 'wght@400;500;600;700', 'Fira Mono': 'wght@400;500;700', 'Source Code Pro': 'wght@400;500;600;700',
    'Red Hat Mono': 'wght@400;500;600;700', 'Martian Mono': 'wght@400;500;600;700', 'Azeret Mono': 'wght@400;500;600;700', 'Spline Sans Mono': 'wght@400;500;600;700',
    'Fragment Mono': '', 'Atkinson Hyperlegible': 'wght@400;700',
    'Courier Prime': 'wght@400;700', 'Syne': 'wght@400;500;600;700;800'
  };
  var SERIF = ['Season Mix', 'Source Serif 4', 'Newsreader', 'Literata', 'Fraunces', 'EB Garamond', 'Libre Caslon Text', 'Libre Baskerville',
    'Spectral', 'Instrument Serif', 'Cormorant Garamond', 'Bodoni Moda', 'Zilla Slab', 'Roboto Slab', 'IBM Plex Serif', 'Lora', 'Crimson Pro',
    'Gelasio', 'Playfair Display', 'Merriweather', 'Bitter', 'Roboto Serif', 'Petrona', 'Brygada 1918', 'Alegreya', 'Libre Bodoni', 'Besley', 'Domine', 'Vollkorn', 'Aleo', 'Faustina', 'Noto Serif', 'Noto Serif Display', 'Ibarra Real Nova', 'PT Serif', 'Arvo', 'Cardo', 'Crimson Text', 'Noticia Text', 'Old Standard TT', 'DM Serif Display', 'DM Serif Text', 'Young Serif', 'Gloock', 'Hedvig Letters Serif'];
  var MONO = ['Courier Prime', 'Geist Mono', 'IBM Plex Mono', 'JetBrains Mono', 'DM Mono', 'Space Mono', 'System mono', 'Roboto Mono', 'Fira Code', 'Fira Mono', 'Source Code Pro', 'Red Hat Mono', 'Martian Mono', 'Azeret Mono', 'Spline Sans Mono', 'Fragment Mono'];
  // fonts with a single weight: headings in these are shown at 400 when chosen as an override (no faux bold)
  var SINGLE = { 'Instrument Serif': 1, 'DM Serif Display': 1, 'DM Serif Text': 1, 'Young Serif': 1, 'Gloock': 1, 'Hedvig Letters Serif': 1 };
  function isSerif(f) { return SERIF.indexOf(f) >= 0; }
  function isMono(f) { return MONO.indexOf(f) >= 0; }
  function stack(f) {
    if (f === 'System mono') return 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    if (isMono(f)) return '"' + f + '", ui-monospace, Menlo, monospace';
    return '"' + f + '", ' + (isSerif(f) ? 'Georgia, serif' : 'system-ui, -apple-system, sans-serif');
  }
  function googleUrl(f) {
    if (LOCAL[f] || !(f in GOOGLE)) return null;
    return 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + (GOOGLE[f] ? ':' + GOOGLE[f] : '') + '&display=swap';
  }

  // Alternative pairings, chosen per variant according to its character
  var SERIF_LED = [
    { n: 'Source Serif + Source Sans', d: 'Source Serif 4', t: 'Source Sans 3', u: 'Source Sans 3', m: 'IBM Plex Mono' },
    { n: 'Newsreader + Inter', d: 'Newsreader', t: 'Inter', u: 'Inter', m: 'JetBrains Mono' },
    { n: 'Fraunces + Inter Tight', d: 'Fraunces', t: 'Inter Tight', u: 'Inter Tight', m: 'DM Mono' },
    { n: 'EB Garamond + Instrument Sans', d: 'EB Garamond', t: 'EB Garamond', u: 'Instrument Sans', m: '' },
    { n: 'Literata + Public Sans', d: 'Literata', t: 'Literata', u: 'Public Sans', m: 'IBM Plex Mono' },
    { n: 'Libre Caslon + Libre Franklin', d: 'Libre Caslon Text', t: 'Libre Franklin', u: 'Libre Franklin', m: '' },
    { n: 'Spectral + Jost', d: 'Spectral', t: 'Spectral', u: 'Jost', m: 'DM Mono' },
    { n: 'Instrument Serif + Instrument Sans', d: 'Instrument Serif', t: 'Instrument Sans', u: 'Instrument Sans', m: 'Geist Mono' }
  ];
  var SANS_LED = [
    { n: 'Inter Tight + Inter', d: 'Inter Tight', t: 'Inter', u: 'Inter', m: 'JetBrains Mono' },
    { n: 'Instrument Sans', d: 'Instrument Sans', t: 'Instrument Sans', u: 'Instrument Sans', m: 'Geist Mono' },
    { n: 'Schibsted Grotesk + Inter', d: 'Schibsted Grotesk', t: 'Inter', u: 'Inter', m: 'IBM Plex Mono' },
    { n: 'IBM Plex Sans + Plex Mono', d: 'IBM Plex Sans', t: 'IBM Plex Sans', u: 'IBM Plex Mono', m: 'IBM Plex Mono' },
    { n: 'Space Grotesk + Inter', d: 'Space Grotesk', t: 'Inter', u: 'Inter', m: 'Space Mono' },
    { n: 'Manrope + Public Sans', d: 'Manrope', t: 'Public Sans', u: 'Public Sans', m: 'DM Mono' },
    { n: 'Hanken Grotesk', d: 'Hanken Grotesk', t: 'Hanken Grotesk', u: 'Hanken Grotesk', m: 'JetBrains Mono' },
    { n: 'Bricolage + Inter', d: 'Bricolage Grotesque', t: 'Inter', u: 'Inter', m: 'Geist Mono' }
  ];
  // Always offered: pairings that move away from the warm-serif-plus-sans look, chosen to suit crimson on white / off-white
  var FRESH = [
    { n: 'Plex system: Plex Sans + Plex Serif + Plex Mono', d: 'IBM Plex Sans', t: 'IBM Plex Serif', u: 'IBM Plex Sans', m: 'IBM Plex Mono' },
    { n: 'Schibsted Grotesk + Source Serif body', d: 'Schibsted Grotesk', t: 'Source Serif 4', u: 'Schibsted Grotesk', m: 'IBM Plex Mono' },
    { n: 'Geist throughout (Arrow site sans)', d: 'Geist', t: 'Geist', u: 'Geist', m: 'Geist Mono' },
    { n: 'Libre Bodoni + Work Sans', d: 'Libre Bodoni', t: 'Work Sans', u: 'Work Sans', m: 'Roboto Mono' },
    { n: 'Familjen Grotesk + Newsreader body', d: 'Familjen Grotesk', t: 'Newsreader', u: 'Familjen Grotesk', m: 'JetBrains Mono' },
    { n: 'Red Hat Display + Text + Mono', d: 'Red Hat Display', t: 'Red Hat Text', u: 'Red Hat Text', m: 'Red Hat Mono' },
    { n: 'Mona Sans + Martian Mono', d: 'Mona Sans', t: 'Mona Sans', u: 'Mona Sans', m: 'Martian Mono' },
    { n: 'Bitter slab + Fira Sans', d: 'Bitter', t: 'Fira Sans', u: 'Fira Sans', m: 'Fira Code' },
    { n: 'Chivo + Roboto Mono', d: 'Chivo', t: 'Chivo', u: 'Chivo', m: 'Roboto Mono' },
    { n: 'Funnel Display + Funnel Sans', d: 'Funnel Display', t: 'Funnel Sans', u: 'Funnel Sans', m: 'Geist Mono' },
    { n: 'DM Serif Display + DM Sans', d: 'DM Serif Display', t: 'DM Sans', u: 'DM Sans', m: 'DM Mono' },
    { n: 'Space Grotesk + Plex Sans + Plex Mono', d: 'Space Grotesk', t: 'IBM Plex Sans', u: 'IBM Plex Sans', m: 'IBM Plex Mono' }
  ];
  // Always offered: the live site's fonts and close relatives
  var BRAND = [
    { n: 'Arrow site: Season Mix + Geist', d: 'Season Mix', t: 'Geist', u: 'Geist', m: 'System mono' },
    { n: 'Season Mix + Season Sans', d: 'Season Mix', t: 'Season Sans', u: 'Season Sans', m: 'Geist Mono' },
    { n: 'Season Sans + Geist', d: 'Season Sans', t: 'Geist', u: 'Geist', m: 'Geist Mono' },
    { n: 'Season Mix + Geist Mono labels', d: 'Season Mix', t: 'Geist', u: 'Geist Mono', m: 'Geist Mono' },
    { n: 'Geist + Geist Mono', d: 'Geist', t: 'Geist', u: 'Geist', m: 'Geist Mono' }
  ];

  function combosFor(i, p) {
    var orig = { n: 'As designed: ' + p.d + (p.t !== p.d ? ' + ' + p.t : ''), d: p.d, t: p.t, u: p.u, m: isMono(p.u) ? p.u : '', original: true };
    function same(a, b) { return a.d === b.d && a.t === b.t && a.u === b.u && (a.m || '') === (b.m || ''); }
    var out = [orig], k, list;
    if (p.fs && p.fs.length) {             // suggestions chosen for this variant
      list = p.fs.map(function (f) { return { n: f[0], d: f[1], t: f[2], u: f[3], m: f[4] || '' }; });
    } else {                               // otherwise: five from the matching pool, one contrasting
      var pool = (isSerif(p.d) ? SERIF_LED : SANS_LED).concat(FRESH), other = isSerif(p.d) ? SANS_LED : SERIF_LED;
      list = [];
      for (k = 0; list.length < 5 && k < pool.length; k++) list.push(pool[(i * 3 + k) % pool.length]);
      list.push(other[(i * 5) % other.length]);
    }
    list.forEach(function (c) { if (!out.some(function (o) { return same(o, c); })) out.push(c); });
    return out;
  }

  // one big group per kind (plus the Arrow fonts), alphabetical
  var ARROW = ['Season Mix', 'Season Sans', 'Geist'];
  var SLAB = ['Aleo', 'Arvo', 'Besley', 'Bitter', 'Roboto Slab', 'Zilla Slab'];
  var ALL_SERIF = SERIF.filter(function (f) { return ARROW.indexOf(f) < 0 && SLAB.indexOf(f) < 0; }).sort();
  var ALL_SANS = Object.keys(GOOGLE).filter(function (f) { return !isSerif(f) && !isMono(f) && SLAB.indexOf(f) < 0; }).sort();
  var ALL_MONO = MONO.filter(function (f) { return f !== 'System mono'; }).sort();
  var ROLE_OPTIONS = {
    d: { 'Arrow fonts': ARROW, 'Sans': ALL_SANS, 'Serif': ALL_SERIF, 'Slab': SLAB, 'Mono': ALL_MONO },
    t: { 'Arrow fonts': ['Geist', 'Season Sans', 'Season Mix'], 'Sans': ALL_SANS, 'Serif': ALL_SERIF, 'Slab': SLAB, 'Mono': ALL_MONO },
    u: { 'Arrow fonts': ['Geist', 'Season Sans'], 'Sans': ALL_SANS, 'Mono': ALL_MONO, 'Serif': ALL_SERIF },
    m: { 'Mono': ['', 'System mono'].concat(ALL_MONO), 'Sans': ['Geist', 'Season Sans', 'Inter'] }
  };

  window.ARROW_FONTS = {
    roles: [['d', 'Headings'], ['t', 'Body'], ['u', 'Labels'], ['m', 'Mono']],
    stack: stack, googleUrl: googleUrl, combosFor: combosFor, roleOptions: ROLE_OPTIONS, single: function (f) { return !!SINGLE[f]; },
    label: function (f) { return f === '' ? 'Same as labels' : f; }
  };
})();
