
export type Rng = () => number

const NEON = '#B4FF41'
const RED = '#FF3B3B'
const WHITE = '#FFFFFF'

const esc = (t: string): string => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const f = (n: number): string => String(Math.round(n * 10) / 10)
const pick = <T>(rng: Rng, arr: T[]): T => arr[Math.floor(rng() * arr.length)] as T

const wrap = (w: number, h: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`

/** Soyut baskı: stil 0-4, merkez (cx,cy), ölçek sc */
function graphic(style: number, cx: number, cy: number, sc: number, rng: Rng, ink: string, accent: string): string {
  const r = (n: number) => f(n * sc)
  const g: string[] = []
  switch (style) {
    case 0:
      for (let i = 0; i < 4; i++) g.push(`<circle cx="${cx}" cy="${cy}" r="${r(80 - i * 18)}" fill="none" stroke="${i % 2 ? ink : accent}" stroke-width="${r(4)}"/>`)
      g.push(`<circle cx="${f(cx + 40 * sc)}" cy="${f(cy - 40 * sc)}" r="${r(10)}" fill="${RED}"/>`)
      break
    case 1:
      for (let i = 0; i < 3; i++) {
        const k = 90 - i * 25
        g.push(`<polygon points="${cx},${f(cy - k * sc)} ${f(cx + k * sc)},${f(cy + k * 0.7 * sc)} ${f(cx - k * sc)},${f(cy + k * 0.7 * sc)}" fill="none" stroke="${i === 1 ? RED : accent}" stroke-width="${r(5)}"/>`)
      }
      break
    case 2:
      for (let i = 0; i < 7; i++) g.push(`<rect x="${f(cx - 90 * sc + i * 28 * sc)}" y="${f(cy - 80 * sc)}" width="${r(12)}" height="${r(160)}" fill="${i % 3 === 0 ? RED : accent}" transform="skewX(-15)"/>`)
      break
    case 3:
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        if (rng() < 0.35) continue
        g.push(`<rect x="${f(cx - 90 * sc + i * 46 * sc)}" y="${f(cy - 90 * sc + j * 46 * sc)}" width="${r(36)}" height="${r(36)}" fill="${rng() < 0.2 ? RED : rng() < 0.5 ? accent : ink}"/>`)
      }
      break
    default:
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2
        const l = 40 + rng() * 55
        g.push(`<line x1="${f(cx + Math.cos(a) * 25 * sc)}" y1="${f(cy + Math.sin(a) * 25 * sc)}" x2="${f(cx + Math.cos(a) * l * sc)}" y2="${f(cy + Math.sin(a) * l * sc)}" stroke="${i % 5 === 0 ? RED : accent}" stroke-width="${r(5)}"/>`)
      }
      g.push(`<circle cx="${cx}" cy="${cy}" r="${r(14)}" fill="${ink}"/>`)
  }
  return g.join('')
}

function art(w: number, h: number, rng: Rng): string {
  const s: string[] = [`<rect width="${w}" height="${h}" fill="#0B0B0B"/>`]
  const n = 7 + Math.floor(rng() * 4)
  for (let i = 0; i < n; i++) {
    const x = rng() * w
    const y = rng() * h
    const size = (0.08 + rng() * 0.25) * h
    const col = pick(rng, [NEON, WHITE, RED, '#2A2A2A', '#1C1C1C'])
    const op = col === '#2A2A2A' || col === '#1C1C1C' ? 1 : 0.15 + rng() * 0.45
    const k = Math.floor(rng() * 4)
    if (k === 0) s.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(size)}" fill="none" stroke="${col}" stroke-width="${f(2 + rng() * 6)}" opacity="${f(op)}"/>`)
    else if (k === 1) s.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(size)}" height="${f(size * 0.4)}" fill="${col}" opacity="${f(op)}" transform="rotate(${f(-20 + rng() * 40)} ${f(x)} ${f(y)})"/>`)
    else if (k === 2) s.push(`<polygon points="${f(x)},${f(y)} ${f(x + size)},${f(y + size * 0.3)} ${f(x + size * 0.4)},${f(y + size)}" fill="${col}" opacity="${f(op)}"/>`)
    else s.push(`<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + size * 2)}" y2="${f(y - size)}" stroke="${col}" stroke-width="${f(3 + rng() * 8)}" opacity="${f(op)}"/>`)
  }
  s.push(`<rect x="0" y="${h - 10}" width="${w}" height="10" fill="${NEON}"/>`)
  return s.join('')
}

export const bannerSvg = (w: number, h: number, rng: Rng): string => wrap(w, h, art(w, h, rng))

export function seriesBannerSvg(name: string, tagline: string, rng: Rng): string {
  return wrap(1600, 500, art(1600, 500, rng)
    + `<rect x="80" y="170" width="16" height="16" fill="${NEON}"/>`
    + `<text x="112" y="186" fill="${WHITE}" font-family="Arial,sans-serif" font-weight="700" font-size="22" letter-spacing="4">${esc(tagline.toUpperCase())}</text>`
    + `<text x="80" y="290" fill="${WHITE}" font-family="Arial,sans-serif" font-weight="700" font-size="110">${esc(name.toUpperCase())}</text>`)
}

export function seriesLogoSvg(name: string, rng: Rng): string {
  const words = name.toUpperCase().split(' ')
  const style = Math.floor(rng() * 5)
  return wrap(400, 400, `<rect width="400" height="400" fill="#0B0B0B"/>${graphic(style, 200, 160, 1.3, rng, WHITE, NEON)}`
    + words.map((wd, i) => `<text x="200" y="${320 + i * 34}" fill="${WHITE}" font-family="Arial,sans-serif" font-weight="700" font-size="30" text-anchor="middle" letter-spacing="3">${esc(wd)}</text>`).join(''))
}

export const guideSvg = (rng: Rng): string => wrap(1200, 630, art(1200, 630, rng))
