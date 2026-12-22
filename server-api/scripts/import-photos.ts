/**
 * collections/ klasöründeki ürün fotoğraflarını (yapay zekâyla üretilmiş, 1728x2304 JPEG)
 * web'e uygun WebP'ye çevirir: kart için 600px, detay/büyütme için 1200px genişlik.
 * Kullanım: `npm run photos` (ImageMagick `magick` komutu gerekir). Asıl dosyalar repoya girmez.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ProductTypeSlug } from '../../types'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const SRC = join(ROOT, 'collections')
const OUT = join(ROOT, 'public', 'img', 'photos')
const SIZES = [600, 1200] as const

type Photo = [file: string, series: string, type: ProductTypeSlug]

const B = (hash: string, n?: number) => `Gemini_Generated_Image_${hash}${n === undefined ? '' : `(${n})`}.jpeg`

// Görseller tek tek incelenerek eşlendi: 10 seri × 4 ürün türü, her biri bir kez
const PHOTOS: Photo[] = [
  [B('6da8ab9154fb9cf0'), 'void-pilot', 'oversize-tshirt'],
  [B('6da8ab9154fb9cf0', 1), 'neon-ronin', 'sweatpant-jogger'],
  [B('6da8ab9154fb9cf0', 2), 'midnight-courier', 'oversize-hoodie'],
  [B('6da8ab9154fb9cf0', 3), 'pixel-warden', 'oversize-hoodie'],
  [B('6da8ab9154fb9cf0', 4), 'captain-static', 'oversize-tshirt'],
  [B('6da8ab9154fb9cf0', 5), 'hollow-bloom', 'short'],
  [B('6da8ab9154fb9cf0', 6), 'chrome-kitsune', 'sweatpant-jogger'],
  [B('6da8ab9154fb9cf0', 7), 'rev-syndicate', 'short'],
  [B('6da8ab9154fb9cf0', 8), 'iron-requiem', 'sweatpant-jogger'],
  [B('6da8ab9154fb9cf0', 9), 'paper-comet', 'oversize-tshirt'],
  [B('8396b6c0ef04ee62'), 'void-pilot', 'sweatpant-jogger'],
  [B('8396b6c0ef04ee62', 1), 'neon-ronin', 'oversize-hoodie'],
  [B('8396b6c0ef04ee62', 2), 'midnight-courier', 'short'],
  [B('8396b6c0ef04ee62', 3), 'pixel-warden', 'oversize-tshirt'],
  [B('8396b6c0ef04ee62', 4), 'captain-static', 'short'],
  [B('8396b6c0ef04ee62', 5), 'hollow-bloom', 'sweatpant-jogger'],
  [B('8396b6c0ef04ee62', 6), 'chrome-kitsune', 'short'],
  [B('8396b6c0ef04ee62', 7), 'rev-syndicate', 'oversize-tshirt'],
  [B('8396b6c0ef04ee62', 8), 'iron-requiem', 'oversize-hoodie'],
  [B('8396b6c0ef04ee62', 9), 'paper-comet', 'sweatpant-jogger'],
  [B('cd5833c84a37046c'), 'void-pilot', 'oversize-hoodie'],
  [B('cd5833c84a37046c', 1), 'neon-ronin', 'oversize-tshirt'],
  [B('cd5833c84a37046c', 2), 'midnight-courier', 'sweatpant-jogger'],
  [B('cd5833c84a37046c', 3), 'pixel-warden', 'short'],
  [B('cd5833c84a37046c', 4), 'captain-static', 'oversize-hoodie'],
  [B('cd5833c84a37046c', 5), 'hollow-bloom', 'oversize-tshirt'],
  [B('cd5833c84a37046c', 6), 'chrome-kitsune', 'oversize-hoodie'],
  [B('cd5833c84a37046c', 7), 'rev-syndicate', 'sweatpant-jogger'],
  [B('cd5833c84a37046c', 8), 'iron-requiem', 'oversize-tshirt'],
  [B('cd5833c84a37046c', 9), 'paper-comet', 'short'],
  [B('f8babce673d1683e'), 'void-pilot', 'short'],
  [B('f8babce673d1683e', 1), 'neon-ronin', 'short'],
  [B('f8babce673d1683e', 2), 'midnight-courier', 'oversize-tshirt'],
  [B('f8babce673d1683e', 3), 'pixel-warden', 'sweatpant-jogger'],
  [B('f8babce673d1683e', 4), 'captain-static', 'sweatpant-jogger'],
  [B('f8babce673d1683e', 5), 'hollow-bloom', 'oversize-hoodie'],
  [B('f8babce673d1683e', 6), 'chrome-kitsune', 'oversize-tshirt'],
  [B('f8babce673d1683e', 7), 'rev-syndicate', 'oversize-hoodie'],
  [B('f8babce673d1683e', 8), 'iron-requiem', 'short'],
  [B('f8babce673d1683e', 9), 'paper-comet', 'oversize-hoodie'],
]

const keys = new Set(PHOTOS.map(([, s, t]) => `${s}/${t}`))
if (keys.size !== PHOTOS.length) throw new Error('Aynı seri/tür iki kez eşlenmiş')

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
for (const [file, series, type] of PHOTOS) {
  const src = join(SRC, file)
  if (!existsSync(src)) throw new Error(`Bulunamadı: ${src}`)
  for (const w of SIZES) {
    execFileSync('magick', [src, '-resize', `${w}x`, '-strip', '-quality', w === 600 ? '78' : '82', join(OUT, `${series}-${type}-${w}.webp`)])
  }
}
console.log(`${PHOTOS.length} fotoğraf × ${SIZES.length} boyut → public/img/photos`)
