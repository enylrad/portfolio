// Pixel art sprites defined as character matrices.
// Each letter is a PALETTE colour; '.' is transparent.
// Used both on the page (SVG) and in the mini-game (canvas).

export const PALETTE = {
  G: '#3ddc84', // Android green
  W: '#ffffff',
  K: '#10131a',
  R: '#ff5c7a',
  P: '#8b6cff',
  Y: '#ffd166',
  O: '#f59e0b',
  C: '#0891b2',
  c: '#67e8f9',
  N: '#1b1f4b',
  n: '#2d3170',
  M: '#f4f1de',
  B: '#0b0d1a',
  L: '#ffb703',
  H: '#ff5c8a',
  D: '#3a4252',
  E: '#cbd5e1',
  F: '#a16207',
  U: '#3b82f6',
  u: '#93c5fd',
};

// Project icons (the label on each cartridge).
const PROJECT_ICONS = {
  // Case studies
  'c-car': [
    '................',
    '....UUUUUUUU....',
    '...UuuuuuuuuU...',
    '..UuuuuuuuuuuU..',
    '..UuuuuuuuuuuU..',
    '.UUUUUUUUUUUUUU.',
    'UUUUUUUUUUUUUUUU',
    'UYYUUUUUUUUUUYYU',
    'UYYUUKKKKKKUUYYU',
    'UUUUUUUUUUUUUUUU',
    '.UUUUUUUUUUUUUU.',
    '.KKK........KKK.',
    '.KKK........KKK.',
  ],
  'c-kmp': [
    'HHHHHOOOOOOOOOOO',
    'HHHHHHOOOOOOOOO.',
    'HHHHHHHOOOOOOO..',
    'HHHHHHHHOOOOO...',
    'HHHHHHHHHOOO....',
    'PHHHHHHHHHO.....',
    'PPHHHHHHHH......',
    'PPPHHHHHH.......',
    'PPPPHHHHH.......',
    'PPPPPHHHHH......',
    'PPPPPPHHHHH.....',
    'PPPPPPPHHHHH....',
    'PPPPPPPPHHHHH...',
    'PPPPPPPPPHHHHH..',
    'PPPPPPPPPPHHHHH.',
    'PPPPPPPPPPPHHHHH',
  ],
  'c-layers': [
    '..GGGGGGGGGGGG..',
    '..GGGGGGGGGGGG..',
    '..GWWGGGGGGGGG..',
    '................',
    '..UUUUUUUUUUUU..',
    '..UUUUUUUUUUUU..',
    '..UuuUUUUUUUUU..',
    '................',
    '..DDDDDDDDDDDD..',
    '..DDDDDDDDDDDD..',
    '..DEEDDDDDDDDD..',
  ],
  // Current open-source project
  'p-azucarillo': [
    '................',
    '....KKKKKKKKKK..',
    '...KWWWWWWWWWKK.',
    '..KWWWWWWWWWKEK.',
    '.KKKKKKKKKKKEEK.',
    '.KMMMMMMMMMKEEK.',
    '.KMMKMMMKMMKEEK.',
    '.KMMKMMMKMMKEEK.',
    '.KHMMMMMMMHKEEK.',
    '.KMMKMMMKMMKEEK.',
    '.KMMMKKKMMMKEK..',
    '.KMMMMMMMMMKK...',
    '.KKKKKKKKKKK....',
    '................',
  ],
  // Personal KMP game published on Google Play
  'p-luya': [
    '................',
    '..KKKKKKKKKKKK..',
    '.KRRRRRRRRRRRRK.',
    '.KRYYYYYYYYYYRK.',
    '.KRYKKKKKKKKYRK.',
    '.KRYKDDWWDDKYRK.',
    '.KRYKDWKKWDKYRK.',
    '.KRYKDDDKWDKYRK.',
    '.KRYKDDWWDDKYRK.',
    '.KRYKDDDDDDKYRK.',
    '.KRYKDDWWDDKYRK.',
    '.KRYKKKKKKKKYRK.',
    '.KRRRRRRRRRRRRK.',
    '..KKKKKKKKKKKK..',
  ],
  // Product era
  'p-mercurio': [
    '................',
    '.......KK.......',
    '.....KKPPKK.....',
    '...KKPPPPPPKK...',
    '.KKPPPPPPPPPPKK.',
    'KPPPPPPPPPPPPPPK',
    '.KKPPPPPPPPPPKKY',
    '...KKPPPPPPKK.Y.',
    '...KDKKPPKKDK.Y.',
    '...KDDDKKDDDK.Y.',
    '...KDDDDDDDDK.YY',
    '...KDDDDDDDDK...',
    '....KKDDDDKK....',
    '......KKKK......',
  ],
  'p-smartstation': [
    '................',
    '..GGGGGGGG......',
    '..GWWWWWWG.K....',
    '..GWKKKKWG..K...',
    '..GWWWWWWG..K...',
    '..GGGGGGGGK.K...',
    '..GGGGGGGG.KK...',
    '..GGGGGGGG..K...',
    '..GGYYYYGG..K...',
    '..GGGGGGGG..K...',
    '..GGGGGGGG.KK...',
    '..GGGGGGGGK.....',
    '.KKKKKKKKKK.....',
    '.KKKKKKKKKK.....',
  ],
  'p-fantasy': [
    '.....KKKKKK.....',
    '...KKWWWWWWKK...',
    '..KWWWWKKWWWWK..',
    '.KWWWWKKKKWWWWK.',
    '.KWWWWWKKWWWWWK.',
    'KKKWWWWWWWWWWKKK',
    'KKWWWWWWWWWWWWKK',
    'KWWWWWWWWWWWWWWK',
    'KWWWKKWWWWKKWWWK',
    '.KWKKKKWWKKKKWK.',
    '.KWWKKWWWWKKWWK.',
    '..KWWWWWWWWWWK..',
    '...KKWWWWWWKK...',
    '.....KKKKKK.....',
  ],
};

const droidBody = [
  '...G........G...',
  '....G......G....',
  '.....GGGGGG.....',
  '...GGGGGGGGGG...',
  '..GGGWGGGGWGGG..',
  '..GGGGGGGGGGGG..',
  '................',
  'G.GGGGGGGGGGGG.G',
  'G.GGGGGGGGGGGG.G',
  'G.GGGGGGGGGGGG.G',
  'G.GGGGGGGGGGGG.G',
  '..GGGGGGGGGGGG..',
  '..GGGGGGGGGGGG..',
];

const mirror = (rows) => rows.map((r) => [...r].reverse().join(''));

export const SPRITES = {
  droid: [...droidBody, '....GG....GG....', '....GG....GG....'],
  droidRunA: [...droidBody, '....GG....GG....', '...GG......GG...'],
  droidRunB: [...droidBody, '....GG....GG....', '.....GG..GG.....'],
  droidDuck: [
    '..G..........G..',
    '...GGGGGGGGGG...',
    '..GGGWGGGGWGGG..',
    '..GGGGGGGGGGGG..',
    'G.GGGGGGGGGGGG.G',
    'G.GGGGGGGGGGGG.G',
    '..GGGGGGGGGGGG..',
    '...GG......GG...',
  ],
  robot: [
    '.....O......',
    '.....K......',
    '..RRRRRRRR..',
    '..RWWRRWWR..',
    '..RWKRRWKR..',
    '..RRRRRRRR..',
    '..RRKKKKRR..',
    '............',
    '.RRRRRRRRRR.',
    'K.RRRRRRRR.K',
    '..RRRRRRRR..',
    '..KK....KK..',
  ],
  droneA: [
    'KKKKK....KKKKK',
    '..K........K..',
    '..PPPPPPPPPP..',
    '.PPWWPPPPWWPP.',
    '.PPWKPPPPWKPP.',
    '..PPPPPPPPPP..',
    '...P......P...',
    '..PP......PP..',
  ],
  droneB: [
    '.KKK......KKK.',
    '..K........K..',
    '..PPPPPPPPPP..',
    '.PPWWPPPPWWPP.',
    '.PPWKPPPPWKPP.',
    '..PPPPPPPPPP..',
    '...P......P...',
    '..PP......PP..',
  ],
  sparkA: [
    '...Y....',
    '..YY..Y.',
    '.YYWY.Y.',
    'YYWWWYY.',
    '.YWWWY..',
    '..YWY.Y.',
    '.Y.Y.YY.',
    'OOOOOOOO',
  ],
  coin: [
    '..CCCCC..',
    '.CcccccC.',
    'CccCCCccC',
    'CcCcccccC',
    'CcCcccccC',
    'CcCcccccC',
    'CccCCCccC',
    '.CcccccC.',
    '..CCCCC..',
  ],
  bluetooth: [
    '....W....',
    '....WW...',
    '....W.W..',
    '.W..W..W.',
    '..W.W.W..',
    '...WWW...',
    '....W....',
    '...WWW...',
    '..W.W.W..',
    '.W..W..W.',
    '....W.W..',
    '....WW...',
    '....W....',
  ],
  // Nav mascot (see js/mascot.js)
  mascotShades: [
    'KKKKKKKKKKKK',
    '.KKKK..KKKK.',
    '..KK....KK..',
  ],
  mascotHeart: [
    'RR.RR',
    'RRRRR',
    '.RRR.',
    '..R..',
  ],
  mascotSparkle: [
    '..Y..',
    '..Y..',
    'YYWYY',
    '..Y..',
    '..Y..',
  ],
  // Night-time cover art for the head unit's "Now playing" card.
  cover: [
    'NNNNNNNNNNNNNNNN',
    'NNYNNNNNNNNMMNNN',
    'NNNNNNNNNNMMMMNN',
    'NNNNNNYNNNMMMMNN',
    'NNNNNNNNNNNMMNNN',
    'NYNNNNNNNNNNNNYN',
    'nnnnnnnnnnnnnnnn',
    'nnnnnnnnnnnnnnnn',
    'HHHHHHHHHHHHHHHH',
    'HHBBHHHHHBBBHHHH',
    'HBBBHBBHHBLBHBBH',
    'BBLBBBBBHBBBBBLB',
    'BBBBBLBBBBBLBBBB',
    'BLBBBBBBBBBBBLBB',
    'BBBBLBBBLBBBBBBB',
    'BBBBBBBBBBBBBBBB',
  ],
};
SPRITES.sparkB = [...mirror(SPRITES.sparkA.slice(0, 7)), SPRITES.sparkA[7]];
Object.assign(SPRITES, PROJECT_ICONS);

// Walks the matrix, grouping adjacent same-colour pixels into horizontal runs.
function runs(rows, cb) {
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let len = 1;
      while (row[x + len] === ch) len++;
      if (ch !== '.') cb(ch, x, y, len);
      x += len;
    }
  });
}

export function spriteSVG(name) {
  const rows = SPRITES[name];
  let rects = '';
  runs(rows, (ch, x, y, len) => {
    rects += `<rect x="${x}" y="${y}" width="${len}" height="1" fill="${PALETTE[ch]}"/>`;
  });
  return `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${rects}</svg>`;
}

// Draws a sprite on a canvas. `swap` recolours it (e.g. { G: '#ff5c7a' }).
export function drawSprite(ctx, name, x, y, swap) {
  runs(SPRITES[name], (ch, px, py, len) => {
    ctx.fillStyle = swap?.[ch] ?? PALETTE[ch];
    ctx.fillRect(Math.round(x) + px, Math.round(y) + py, len, 1);
  });
}

export const spriteSize = (name) => ({ w: SPRITES[name][0].length, h: SPRITES[name].length });

// Fills the page's <span data-sprite="name"> elements.
export function mountSprites(scope = document) {
  scope.querySelectorAll('[data-sprite]').forEach((el) => {
    if (!el.firstChild) el.innerHTML = spriteSVG(el.dataset.sprite);
  });
}
