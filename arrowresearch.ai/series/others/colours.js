/* Colour options for the Main series: used by the variants browser (dropdowns) and by engine.js.
   Two roles, keeping the 60/30/10 discipline:
     a = accent (accent + a deeper partner, also used for bands, buttons, the mark)
     p = page   (background, alternate panels, ink, muted text, rules) - always light.
   '' for a role means "as designed" (the variant's own colours). */
(function () {
  var ACCENTS = {
    // key: [label, accent, deep], sorted by hue (neutrals last)
    'rose':     ['Dusty rose', '#8a3b4a', '#632a35'],
    'cardinal': ['Cardinal', '#a3172f', '#73101f'],
    'crimson':  ['Crimson', '#8e1f2f', '#5e1220'],
    'vermilion':['Vermilion', '#d7263d', '#9e1a2c'],
    'signal':   ['Signal red', '#d0021b', '#9e0014'],
    'brick':    ['Brick', '#b42318', '#861a12'],
    'rust':     ['Rust', '#a24a2a', '#76331b'],
    'orange':   ['Burnt orange', '#c2410c', '#8f2f08'],
    'intorange':['International orange', '#ff4f00', '#c23c00'],
    'copper':   ['Copper', '#b05a2c', '#7e3c19'],
    'mustard':  ['Mustard', '#b7791f', '#8a5a12'],
    'amber':    ['Amber', '#a86a06', '#7a4c03'],
    'olive':    ['Olive', '#5f6b2d', '#3f4a17'],
    'sage':     ['Sage', '#4d6b57', '#34503e'],
    'forest':   ['Forest', '#2f5d46', '#1e4232'],
    'green':    ['Green', '#1f6f4a', '#154f34'],
    'pine':     ['Pine', '#1f4d3a', '#133326'],
    'jade':     ['Jade', '#00875a', '#00603f'],
    'emerald':  ['Emerald', '#047857', '#065f46'],
    'teal':     ['Teal', '#0f6b6b', '#0a4d4d'],
    'petrol':   ['Petrol', '#0e5a6e', '#093f4e'],
    'cyan':     ['Deep cyan', '#0e7490', '#0a5568'],
    'steel':    ['Steel blue', '#2f6f8f', '#1f4f67'],
    'slate':    ['Slate', '#44607a', '#2f4559'],
    'oxford':   ['Oxford blue', '#1f4e8c', '#002147'],
    // added 2026-12-16: steps between Oxford blue and Navy
    'lapis':    ['Lapis', '#1c467e', '#13315a'],
    'yale':     ['Yale blue', '#00356b', '#00254b'],
    'prussian': ['Prussian blue', '#003153', '#00223a'],
    'navy':     ['Navy', '#13294b', '#0b1a33'],
    'cobalt':   ['Cobalt', '#1f4fbf', '#143a91'],
    'pureblue': ['Pure blue', '#0047ff', '#0030b0'],
    'royal':    ['Royal blue', '#1d4ed8', '#1e3a8a'],
    'indigo':   ['Indigo', '#3d3fb8', '#28298a'],
    'iris':     ['Brand iris', '#4b34cf', '#2c1d8a'],
    'violet':   ['Violet', '#6d28d9', '#4c1d95'],
    'aubergine':['Aubergine', '#5b2a58', '#3e1b3c'],
    'plum':     ['Plum', '#6b2e5f', '#4b1f42'],
    'raspberry':['Raspberry', '#be185d', '#8a1044'],
    'magenta':  ['Deep magenta', '#b0124a', '#7d0c34'],
    'charcoal': ['Charcoal', '#374151', '#1f2937'],
    'ink':      ['Black', '#111111', '#000000']
  };
  var PAGES = {
    // key: [label, bg, alt, ink, muted, rule]
    'white':    ['White, cool grey panels', '#ffffff', '#f3f4f6', '#15171c', '#5b616b', '#e1e4e8'],
    'warmwhite':['White, warm grey panels', '#ffffff', '#f4f3f1', '#1a1a19', '#5f5d58', '#e4e1dc'],
    'offwhite': ['Off-white', '#fcfcfb', '#f3f1ee', '#1a1a19', '#5f5d58', '#e6e3de'],
    'warmgrey': ['Warm grey', '#f4f3f1', '#e9e7e3', '#2a2724', '#625c55', '#dcd8d2'],
    'stone':    ['Stone', '#f3f0eb', '#e7e2da', '#26231f', '#625b52', '#d8d1c6'],
    'paper':    ['Cream paper', '#faf7f0', '#f0ebdf', '#22201b', '#625d52', '#e2dccd'],
    'coolgrey': ['Cool grey', '#f2f3f4', '#e6e8ea', '#1d2024', '#5a6069', '#d8dbdf'],
    'mist':     ['Blue mist', '#f5f8fc', '#e9f0f8', '#0f2238', '#4f6884', '#d3dfec'],
    'sagetint': ['Sage tint', '#f5f6f3', '#e8ece5', '#222823', '#5e675f', '#dbe0d7'],
    'lilac':    ['Lilac tint', '#fafaff', '#efeefb', '#16142b', '#5e5b79', '#e3e1f3'],
    'blush':    ['Blush tint', '#fdf9f8', '#f5ecea', '#251c1b', '#685a57', '#eadedb'],
    // added 2026-12-14
    'snow':     ['Snow', '#fafafa', '#f0f0f0', '#141414', '#5a5a5a', '#e2e2e2'],
    'porcelain':['Porcelain', '#f7f8fa', '#eceff3', '#111827', '#556072', '#dfe3ea'],
    'fog':      ['Fog', '#eef0f2', '#e2e5e9', '#1b1f24', '#58606b', '#d4d8de'],
    'paleblue': ['Pale blue', '#f3f7fd', '#e6eefa', '#0b1f3a', '#4b5f7c', '#d5e0f0'],
    'mint':     ['Mint tint', '#f3faf6', '#e4f2ea', '#13231a', '#50615a', '#d4e6db'],
    'lavender': ['Lavender tint', '#f7f6fd', '#ecebfa', '#16142b', '#5d5a78', '#e0ddf2'],
    'pink':     ['Pale pink', '#fdf6f7', '#f6e9ec', '#231a1c', '#675a5d', '#ecdde1'],
    'sand':     ['Sand', '#f6f3ec', '#ece7dc', '#22201b', '#625d52', '#ddd6c8'],
    'graphite': ['Pale graphite', '#f1f1f1', '#e5e5e5', '#1c1c1c', '#5c5c5c', '#d6d6d6'] // 2026-12-16: was identical to Cool grey; now a true neutral grey
  };
  // whole palettes (page + accent) offered first
  var PALETTES = [
    { n: 'Crimson on warm white', a: 'crimson', p: 'warmwhite' },
    { n: 'Lapis on warm grey', a: '#1c467e/#112a4c', p: 'warmgrey' }, // added 2026-12-16
    { n: 'Rust on warm grey', a: 'rust', p: 'warmgrey' },
    { n: 'Brand iris on white', a: 'iris', p: 'white' },
    { n: 'Oxford blue on white', a: 'oxford', p: 'white' },
    { n: 'Teal on white', a: 'teal', p: 'white' },
    { n: 'Forest on stone', a: 'forest', p: 'stone' },
    { n: 'Sage on sage tint', a: 'sage', p: 'sagetint' },
    { n: 'Copper on cool grey', a: 'copper', p: 'coolgrey' },
    { n: 'Cobalt on blue mist', a: 'cobalt', p: 'mist' },
    { n: 'Plum on blush', a: 'plum', p: 'blush' },
    { n: 'Amber on cream paper', a: 'amber', p: 'paper' },
    { n: 'Black and signal red', a: 'signal', p: 'white' },
    { n: 'Monochrome', a: 'ink', p: 'warmwhite' },
    // added 2026-12-14
    { n: 'Cardinal on off-white', a: 'cardinal', p: 'offwhite' },
    { n: 'Navy on porcelain', a: 'navy', p: 'porcelain' },
    { n: 'Royal blue on pale blue', a: 'royal', p: 'paleblue' },
    { n: 'Emerald on mint', a: 'emerald', p: 'mint' },
    { n: 'Violet on lavender', a: 'violet', p: 'lavender' },
    { n: 'Raspberry on snow', a: 'raspberry', p: 'snow' },
    { n: 'Deep cyan on fog', a: 'cyan', p: 'fog' },
    { n: 'Mustard on white', a: 'mustard', p: 'white' },
    { n: 'International orange on snow', a: 'intorange', p: 'snow' },
    { n: 'Charcoal on pale graphite', a: 'charcoal', p: 'graphite' },
    { n: 'Pine on sand', a: 'pine', p: 'sand' },
    // added 2026-12-16: Lapis with a darker hand-picked partner (an accent can be '#accent/#partner', as from the picker)
    { n: 'Lapis on off-white', a: '#1c467e/#112a4c', p: 'offwhite' }
  ];
  window.ARROW_COLOURS = {
    accents: ACCENTS, pages: PAGES, palettes: PALETTES,
    roles: [['a', 'Accent'], ['p', 'Page']]
  };
})();
