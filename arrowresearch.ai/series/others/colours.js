/* Colour options for the Main series: used by the variants browser (dropdowns) and by engine.js.
   Two roles, keeping the 60/30/10 discipline:
     a = accent (accent + a deeper partner, also used for bands, buttons, the mark)
     p = page   (background, alternate panels, ink, muted text, rules) - always light.
   '' for a role means "as designed" (the variant's own colours). */
(function () {
  var ACCENTS = {
    // key: [label, accent, deep]
    'crimson':  ['Crimson', '#8e1f2f', '#5e1220'],
    'signal':   ['Signal red', '#d0021b', '#9e0014'],
    'brick':    ['Brick', '#b42318', '#861a12'],
    'rust':     ['Rust', '#a24a2a', '#76331b'],
    'copper':   ['Copper', '#b05a2c', '#7e3c19'],
    'orange':   ['Burnt orange', '#c2410c', '#8f2f08'],
    'amber':    ['Amber', '#a86a06', '#7a4c03'],
    'olive':    ['Olive', '#5f6b2d', '#3f4a17'],
    'sage':     ['Sage', '#4d6b57', '#34503e'],
    'forest':   ['Forest', '#2f5d46', '#1e4232'],
    'green':    ['Green', '#1f6f4a', '#154f34'],
    'teal':     ['Teal', '#0f6b6b', '#0a4d4d'],
    'petrol':   ['Petrol', '#0e5a6e', '#093f4e'],
    'steel':    ['Steel blue', '#2f6f8f', '#1f4f67'],
    'slate':    ['Slate', '#44607a', '#2f4559'],
    'oxford':   ['Oxford blue', '#1f4e8c', '#002147'],
    'cobalt':   ['Cobalt', '#1f4fbf', '#143a91'],
    'indigo':   ['Indigo', '#3d3fb8', '#28298a'],
    'iris':     ['Brand iris', '#4b34cf', '#2c1d8a'],
    'plum':     ['Plum', '#6b2e5f', '#4b1f42'],
    'rose':     ['Dusty rose', '#8a3b4a', '#632a35'],
    'ink':      ['Black', '#111111', '#000000']
  };
  var PAGES = {
    // key: [label, bg, alt, ink, muted, rule]
    'white':    ['White, neutral', '#ffffff', '#f3f4f6', '#15171c', '#5b616b', '#e1e4e8'],
    'warmwhite':['White, warm', '#ffffff', '#f4f3f1', '#1a1a19', '#5f5d58', '#e4e1dc'],
    'offwhite': ['Off-white', '#fcfcfb', '#f3f1ee', '#1a1a19', '#5f5d58', '#e6e3de'],
    'warmgrey': ['Warm grey', '#f4f3f1', '#e9e7e3', '#2a2724', '#625c55', '#dcd8d2'],
    'stone':    ['Stone', '#f3f0eb', '#e7e2da', '#26231f', '#625b52', '#d8d1c6'],
    'paper':    ['Cream paper', '#faf7f0', '#f0ebdf', '#22201b', '#625d52', '#e2dccd'],
    'coolgrey': ['Cool grey', '#f2f3f4', '#e6e8ea', '#1d2024', '#5a6069', '#d8dbdf'],
    'mist':     ['Blue mist', '#f5f8fc', '#e9f0f8', '#0f2238', '#4f6884', '#d3dfec'],
    'sagetint': ['Sage tint', '#f5f6f3', '#e8ece5', '#222823', '#5e675f', '#dbe0d7'],
    'lilac':    ['Lilac tint', '#fafaff', '#efeefb', '#16142b', '#5e5b79', '#e3e1f3'],
    'blush':    ['Blush tint', '#fdf9f8', '#f5ecea', '#251c1b', '#685a57', '#eadedb']
  };
  // whole palettes (page + accent) offered first
  var PALETTES = [
    { n: 'Crimson on warm white', a: 'crimson', p: 'warmwhite' },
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
    { n: 'Monochrome', a: 'ink', p: 'warmwhite' }
  ];
  window.ARROW_COLOURS = {
    accents: ACCENTS, pages: PAGES, palettes: PALETTES,
    roles: [['a', 'Accent'], ['p', 'Page']]
  };
})();
