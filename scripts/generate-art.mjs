/**
 * Generates the placeholder artwork used across the site.
 *
 * These are intentionally abstract "stitched textile" compositions rather
 * than photos, so the layout looks finished until real photographs of
 * Appu's work are added. Replace the files in public/images with JPGs and
 * update src/data/images.js — no component changes needed.
 *
 * Run: node scripts/generate-art.mjs
 */

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = join(__dirname, '..', 'public', 'images')
mkdirSync(OUT, { recursive: true })

const P = {
  paper: { bg: '#F3EDE2', deep: '#E7DCC9', ink: '#1B1713', cream: '#FBF7F0', accent: '#E4502A', soft: '#D7C4EE', gold: '#C9A25E' },
  tomato: { bg: '#E4502A', deep: '#C43C1C', ink: '#1B1713', cream: '#FBF7F0', accent: '#F0D27C', soft: '#F2B39D', gold: '#F0D27C' },
  lilac: { bg: '#D7C4EE', deep: '#C3ACE0', ink: '#1B1713', cream: '#FBF7F0', accent: '#E4502A', soft: '#B79BD9', gold: '#C9A25E' },
  butter: { bg: '#F0D27C', deep: '#E4BF57', ink: '#1B1713', cream: '#FBF7F0', accent: '#E4502A', soft: '#F7E3A8', gold: '#C9A25E' },
  sage: { bg: '#AEBFA3', deep: '#93A788', ink: '#1B1713', cream: '#F3EDE2', accent: '#E4502A', soft: '#C9D5C0', gold: '#C9A25E' },
  ink: { bg: '#1B1713', deep: '#2C251E', ink: '#F3EDE2', cream: '#F3EDE2', accent: '#E4502A', soft: '#3A322A', gold: '#D8B36A' },
}

const defs = `
  <filter id="grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.09"/></feComponentTransfer>
  </filter>
`

function grain(w, h) {
  return `<rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.55"/>`
}

function flower(cx, cy, r, petals, fill, stroke, sw = 4, rot = 0) {
  let s = ''
  for (let i = 0; i < petals; i++) {
    const a = (360 / petals) * i + rot
    s += `<ellipse cx="${cx}" cy="${cy - r * 0.56}" rx="${r * 0.3}" ry="${r * 0.56}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" transform="rotate(${a} ${cx} ${cy})"/>`
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.24}" fill="${stroke}"/>`
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.1}" fill="${fill}"/>`
  return s
}

function leaf(x, y, rot, len, fill, stroke = 'none', sw = 0) {
  const d = `M0 0 C ${len * 0.35} ${-len * 0.32}, ${len * 0.72} ${-len * 0.26}, ${len} 0 C ${len * 0.72} ${len * 0.26}, ${len * 0.35} ${len * 0.32}, 0 0 Z`
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" transform="translate(${x} ${y}) rotate(${rot})"/>`
}

function vine(d, color, sw = 3, dash = '2 12') {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${dash}"/>`
}

function beads(x, y, n, gap, r, fill, horizontal = true) {
  let s = ''
  for (let i = 0; i < n; i++) {
    const cx = horizontal ? x + i * gap : x
    const cy = horizontal ? y : y + i * gap
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
  }
  return s
}

function arch(x, y, w, h, fill, stroke = 'none', sw = 0) {
  const r = w / 2
  return `<path d="M${x} ${y + h} L${x} ${y + r} A${r} ${r} 0 0 1 ${x + w} ${y + r} L${x + w} ${y + h} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function wrap(w, h, p, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>${defs}</defs>
  <rect width="${w}" height="${h}" fill="${p.bg}"/>
  ${inner}
  ${grain(w, h)}
</svg>
`
}

/* ------------------------------------------------------------------ */
/* Individual compositions                                             */
/* ------------------------------------------------------------------ */

const art = {}

art['hero-embroidery.svg'] = () => {
  const p = P.paper
  return wrap(1000, 1250, p, `
    ${arch(110, 120, 780, 1030, p.deep, p.ink, 2)}
    ${flower(500, 520, 250, 10, p.accent, p.ink, 4, 12)}
    ${flower(500, 520, 96, 6, p.butter ?? p.gold, p.ink, 4, 30)}
    ${leaf(250, 760, -40, 180, p.sage ?? p.soft)}
    ${leaf(750, 760, 220, 180, p.sage ?? p.soft)}
    ${leaf(300, 300, -120, 140, p.soft)}
    ${leaf(700, 300, -60, 140, p.soft)}
    ${vine('M160 980 Q320 900 500 980 T840 980', p.ink, 3)}
    ${vine('M160 1010 Q320 930 500 1010 T840 1010', p.accent, 3, '3 14')}
    ${beads(210, 240, 7, 96, 7, p.ink)}
    <circle cx="820" cy="1090" r="58" fill="${p.accent}"/>
    <path d="M820 1058 L827 1081 L851 1081 L832 1095 L839 1118 L820 1104 L801 1118 L808 1095 L789 1081 L813 1081 Z" fill="${p.cream}"/>
  `)
}

art['handmade-detail.svg'] = () => {
  const p = P.lilac
  return wrap(900, 700, p, `
    ${arch(80, 40, 740, 660, p.deep)}
    ${flower(450, 300, 180, 12, p.cream, p.ink, 4, 0)}
    ${flower(450, 300, 64, 8, p.accent, p.ink, 4, 20)}
    ${vine('M120 500 Q250 430 380 500 T640 500 T820 500', p.ink, 3)}
    ${vine('M120 540 Q250 470 380 540 T640 540 T820 540', p.cream, 3, '3 12')}
    ${beads(150, 600, 9, 72, 6, p.ink)}
    ${leaf(170, 190, -50, 150, p.accent)}
    ${leaf(730, 190, 230, 150, p.accent)}
  `)
}

art['threadwork-detail.svg'] = () => {
  const p = P.butter
  return wrap(900, 700, p, `
    ${arch(90, 50, 720, 600, p.deep)}
    <g fill="none" stroke="${p.ink}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round">
      <circle cx="450" cy="330" r="210"/>
      <circle cx="450" cy="330" r="160"/>
      <circle cx="450" cy="330" r="110"/>
    </g>
    ${flower(450, 330, 78, 8, p.accent, p.ink, 4)}
    ${vine('M130 560 Q300 620 450 560 T770 560', p.ink, 3)}
    ${beads(160, 120, 8, 82, 6, p.ink)}
    ${leaf(160, 470, -40, 130, p.cream)}
    ${leaf(740, 470, 220, 130, p.cream)}
  `)
}

art['appu-portrait.svg'] = () => {
  const p = P.sage
  return wrap(900, 1150, p, `
    <circle cx="450" cy="520" r="360" fill="${p.cream}" opacity="0.55"/>
    ${arch(150, 300, 600, 850, p.cream, p.ink, 2)}
    <path d="M250 1150 C260 950 360 860 450 860 C540 860 640 950 650 1150 Z" fill="${p.accent}"/>
    <rect x="405" y="760" width="90" height="120" rx="40" fill="#C98B63"/>
    <ellipse cx="450" cy="620" rx="125" ry="150" fill="#D9A57E"/>
    <path d="M325 640 C315 470 375 420 450 420 C525 420 585 470 575 640 C575 560 540 530 450 530 C360 530 325 560 325 640 Z" fill="${p.ink}"/>
    <path d="M320 560 C300 700 300 860 250 980 L360 980 C390 850 400 720 410 600 Z" fill="${p.ink}"/>
    <path d="M580 560 C600 700 600 860 650 980 L540 980 C510 850 500 720 490 600 Z" fill="${p.ink}"/>
    <circle cx="405" cy="625" r="7" fill="${p.ink}"/>
    <circle cx="495" cy="625" r="7" fill="${p.ink}"/>
    <path d="M425 690 Q450 708 475 690" fill="none" stroke="${p.ink}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="350" cy="700" r="12" fill="${p.gold}"/>
    <circle cx="550" cy="700" r="12" fill="${p.gold}"/>
    <path d="M280 860 C360 820 540 820 620 860 L650 1150 L250 1150 Z" fill="${p.soft}" opacity="0.9"/>
    ${flower(360, 960, 60, 8, p.cream, p.ink, 3)}
    ${flower(540, 1030, 42, 8, p.accent, p.ink, 3)}
    ${vine('M290 920 Q450 880 610 920', p.ink, 3, '2 10')}
    ${flower(565, 470, 46, 8, p.accent, p.ink, 3)}
    ${leaf(300, 1080, -30, 120, p.cream)}
  `)
}

art['gallery-01.svg'] = () => {
  const p = P.paper
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.deep, p.ink, 2)}
    ${flower(400, 430, 210, 10, p.accent, p.ink, 4, 8)}
    ${flower(400, 430, 80, 6, p.butter ?? p.gold, p.ink, 4)}
    ${vine('M120 760 Q260 690 400 760 T680 760', p.ink, 3)}
    ${leaf(190, 700, -40, 150, p.soft)}
    ${leaf(610, 700, 220, 150, p.soft)}
    ${beads(180, 180, 6, 88, 7, p.ink)}
  `)
}

art['gallery-02.svg'] = () => {
  const p = P.tomato
  return wrap(800, 1000, p, `
    ${arch(80, 100, 640, 800, p.deep, p.cream, 2)}
    <g fill="none" stroke="${p.cream}" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round">
      <path d="M130 760 Q400 700 670 760"/>
      <path d="M130 800 Q400 740 670 800"/>
      <path d="M130 840 Q400 780 670 840"/>
    </g>
    ${flower(400, 360, 170, 8, p.cream, p.ink, 4)}
    ${flower(400, 360, 62, 8, p.accent, p.ink, 4, 22)}
    ${beads(180, 560, 7, 74, 7, p.accent)}
    ${leaf(180, 640, -30, 130, p.cream)}
    ${leaf(620, 640, 210, 130, p.cream)}
  `)
}

art['gallery-03.svg'] = () => {
  const p = P.lilac
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.deep)}
    <path d="M180 260 C260 420 540 420 620 260" fill="none" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
    <path d="M210 310 C280 450 520 450 590 310" fill="none" stroke="${p.cream}" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
    ${flower(400, 520, 150, 10, p.cream, p.ink, 4)}
    ${flower(400, 520, 56, 8, p.accent, p.ink, 4, 18)}
    ${vine('M160 760 Q400 680 640 760', p.ink, 3)}
    ${beads(170, 830, 8, 66, 6, p.ink)}
    ${leaf(190, 620, -50, 130, p.accent)}
    ${leaf(610, 620, 230, 130, p.accent)}
  `)
}

art['gallery-04.svg'] = () => {
  const p = P.ink
  return wrap(800, 1000, p, `
    <rect x="70" y="90" width="660" height="820" rx="330" fill="none" stroke="${p.gold}" stroke-width="4"/>
    <rect x="110" y="130" width="580" height="740" rx="290" fill="none" stroke="${p.gold}" stroke-width="2" stroke-dasharray="2 12"/>
    <rect x="150" y="170" width="500" height="660" rx="250" fill="none" stroke="${p.accent}" stroke-width="3"/>
    ${flower(400, 470, 160, 12, 'none', p.gold, 3, 0)}
    ${flower(400, 470, 70, 8, p.accent, p.gold, 3, 20)}
    ${beads(220, 800, 9, 45, 5, p.gold)}
    ${beads(220, 230, 9, 45, 5, p.gold)}
    ${vine('M180 650 Q400 590 620 650', p.cream, 2, '2 14')}
  `)
}

art['gallery-05.svg'] = () => {
  const p = P.sage
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.cream)}
    ${flower(280, 330, 90, 8, p.accent, p.ink, 3)}
    ${flower(540, 480, 130, 10, p.soft, p.ink, 3, 14)}
    ${flower(330, 680, 70, 6, p.ink, p.ink, 3)}
    ${vine('M150 820 Q300 740 450 820 T700 820', p.ink, 3)}
    ${leaf(180, 520, -40, 140, p.deep)}
    ${leaf(640, 720, 210, 120, p.deep)}
    ${beads(200, 200, 5, 90, 7, p.ink)}
  `)
}

art['gallery-06.svg'] = () => {
  const p = P.paper
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.soft, p.ink, 2)}
    <path d="M170 300 C280 470 520 470 630 300" fill="none" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
    ${beads(400, 470, 7, 0, 0, p.ink)}
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${400 + (i - 3) * 34}" cy="${500 + Math.abs(i - 3) * 12}" r="9" fill="${p.accent}"/>`).join('')}
    ${flower(400, 700, 120, 10, p.cream, p.ink, 3)}
    ${flower(400, 700, 46, 8, p.accent, p.ink, 3, 18)}
    ${vine('M150 870 Q400 800 650 870', p.ink, 3)}
    ${leaf(180, 620, -40, 130, p.deep)}
    ${leaf(620, 620, 220, 130, p.deep)}
  `)
}

art['shop-blouses.svg'] = () => {
  const p = P.tomato
  return wrap(800, 1000, p, `
    ${arch(80, 90, 640, 830, p.deep)}
    <path d="M250 260 L330 220 C360 300 440 300 470 220 L550 260 L640 520 L540 560 L560 900 L240 900 L260 560 L160 520 Z" fill="${p.cream}" stroke="${p.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M330 220 C360 320 440 320 470 220" fill="none" stroke="${p.ink}" stroke-width="5"/>
    ${flower(400, 430, 66, 8, p.accent, p.ink, 3)}
    ${vine('M280 700 Q400 650 520 700', p.ink, 3, '2 10')}
    ${beads(280, 760, 6, 48, 5, p.ink)}
    ${flower(400, 800, 40, 6, p.accent, p.ink, 3)}
  `)
}

art['shop-sarees.svg'] = () => {
  const p = P.lilac
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.deep)}
    <path d="M200 260 C320 360 320 720 200 860 L600 860 C480 720 480 360 600 260 Z" fill="${p.cream}" stroke="${p.ink}" stroke-width="4"/>
    <g fill="none" stroke="${p.ink}" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round">
      <path d="M260 320 C360 420 360 700 260 800"/>
      <path d="M340 300 C440 410 440 710 340 820"/>
      <path d="M420 300 C520 410 520 710 420 820"/>
      <path d="M500 320 C600 420 600 700 500 800"/>
    </g>
    <path d="M200 820 L600 820 L600 870 L200 870 Z" fill="${p.accent}"/>
    ${flower(400, 560, 70, 8, p.accent, p.ink, 3)}
    ${beads(230, 920, 8, 50, 5, p.ink)}
  `)
}

art['shop-accessories.svg'] = () => {
  const p = P.butter
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.deep)}
    <rect x="220" y="340" width="360" height="420" rx="150" fill="${p.cream}" stroke="${p.ink}" stroke-width="4"/>
    <path d="M300 340 C300 240 500 240 500 340" fill="none" stroke="${p.ink}" stroke-width="5" stroke-linecap="round"/>
    ${flower(400, 500, 80, 8, p.accent, p.ink, 3)}
    ${vine('M270 620 Q400 580 530 620', p.ink, 3, '2 10')}
    ${beads(280, 680, 6, 48, 5, p.ink)}
    ${flower(230, 250, 46, 8, p.cream, p.ink, 3)}
    ${flower(570, 820, 54, 8, p.accent, p.ink, 3)}
    ${leaf(600, 300, 210, 120, p.cream)}
  `)
}

art['shop-bespoke.svg'] = () => {
  const p = P.ink
  return wrap(800, 1000, p, `
    ${arch(70, 90, 660, 830, p.deep, p.gold, 2)}
    <g fill="none" stroke="${p.cream}" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round">
      <circle cx="400" cy="470" r="200"/>
      <circle cx="400" cy="470" r="140"/>
    </g>
    ${flower(400, 470, 100, 10, 'none', p.gold, 4)}
    ${flower(400, 470, 40, 8, p.accent, p.gold, 3, 18)}
    ${vine('M160 760 Q300 690 440 760 T660 760', p.cream, 2)}
    ${beads(220, 840, 8, 52, 5, p.gold)}
    <path d="M560 220 L640 300" stroke="${p.accent}" stroke-width="5" stroke-linecap="round"/>
    <path d="M640 220 L560 300" stroke="${p.accent}" stroke-width="5" stroke-linecap="round"/>
  `)
}

art['studio-detail.svg'] = () => {
  const p = P.paper
  return wrap(1000, 700, p, `
    ${arch(60, 50, 880, 610, p.deep, p.ink, 2)}
    ${flower(760, 350, 150, 12, p.accent, p.ink, 4, 10)}
    ${flower(760, 350, 56, 8, p.butter ?? p.gold, p.ink, 4)}
    ${vine('M120 520 Q280 440 440 520 T760 520', p.ink, 3)}
    ${vine('M120 560 Q280 480 440 560 T760 560', p.accent, 3, '3 14')}
    ${beads(150, 150, 8, 74, 7, p.ink)}
    ${leaf(200, 300, -40, 150, p.soft)}
    ${leaf(420, 620, 210, 120, p.soft)}
  `)
}

for (const [name, build] of Object.entries(art)) {
  writeFileSync(join(OUT, name), build(), 'utf8')
  console.log('wrote', name)
}

console.log(`\n${Object.keys(art).length} artwork files written to ${OUT}`)
