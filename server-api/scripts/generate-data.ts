/* Deterministik örnek veri üreticisi: npm run data */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner, Campaign, Category, Coupon, MenuNode, Product, ProductColor, ProductImage,
  ProductTypeSlug, ProductVariant, Series, ShippingOption, Size, SizeChart
} from '../../types'
import { faqItems, guides, infoPages } from './content'
import { bannerSvg, guideSvg, seriesBannerSvg, seriesLogoSvg, type Rng } from './svg'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const DATA = join(ROOT, 'server-api', 'data')
const IMG = join(ROOT, 'public', 'img')

// ---- Tohumlu rastgele sayı üreteci (mulberry32) ----
function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rng = mulberry32(20261221)
const int = (min: number, max: number, r: Rng = rng): number => min + Math.floor(r() * (max - min + 1))
const pick = <T>(arr: readonly T[], r: Rng = rng): T => arr[Math.floor(r() * arr.length)] as T
function shuffle<T>(arr: readonly T[], r: Rng = rng): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[a[i], a[j]] = [a[j] as T, a[i] as T]
  }
  return a
}
const hashSeed = (s: string): number => {
  let h = 2166136261
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}
const seeded = (key: string): Rng => mulberry32(hashSeed(key))

const TR_MAP: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }
const slugify = (s: string): string =>
  s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => TR_MAP[c] ?? c).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const round50 = (n: number): number => Math.round(n / 50) * 50

const write = (path: string, content: string): void => {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}
const writeJson = (name: string, value: unknown): void => write(join(DATA, name), JSON.stringify(value, null, 2) + '\n')

// ---- Sabitler ----
interface TypeDef {
  slug: ProductTypeSlug
  name: string
  short: string
  desc: string
  details: string[]
  count: number
}

const COMMON_CARE = 'Yıkama: 30°C, ters çevirerek, yumuşatıcısız'
const COMMON_MADE = 'Üretim: Siparişe özel, 5–7 iş günü'
const TYPES: TypeDef[] = [
  { slug: 'oversize-tshirt', name: 'OVERSIZE TİŞÖRT', short: 'oversize tişört', desc: 'bol kesimli, düşük omuzlu tişört', count: 7,
    details: ['Kumaş: %100 pamuk', 'Gramaj: 220 gsm', 'Kalıp: Oversize, düşük omuz', 'Baskı: Dijital, yıkamaya dayanıklı', COMMON_MADE, COMMON_CARE] },
  { slug: 'oversize-hoodie', name: 'OVERSIZE HOODIE', short: 'oversize hoodie', desc: 'kapüşonlu, kangru cepli, içi şardonlu hoodie', count: 5,
    details: ['Kumaş: %80 pamuk, %20 polyester', 'Gramaj: 320 gsm, içi şardonlu', 'Kalıp: Oversize, kapüşonlu', 'Kangru cep ve bağcıklı kapüşon', COMMON_MADE, COMMON_CARE] },
  { slug: 'sweatpant-jogger', name: 'EŞOFMAN', short: 'jogger eşofman', desc: 'lastikli belli, paçası manşetli jogger eşofman altı', count: 2,
    details: ['Kumaş: %100 pamuk', 'Gramaj: 280 gsm', 'Lastikli bel ve bağcık', 'Paça manşetli, yan cepli', COMMON_MADE, COMMON_CARE] },
  { slug: 'short', name: 'ŞORT', short: 'şort', desc: 'diz üstü boyda rahat şort', count: 2,
    details: ['Kumaş: %100 pamuk', 'Gramaj: 240 gsm', 'Bel bağcığı ve yan cep', 'Diz üstü boy', COMMON_MADE, COMMON_CARE] }
]

interface ThemeDef { slug: string; name: string; description: string }
const THEMES: ThemeDef[] = [
  { slug: 'anime', name: 'ANIME', description: 'Animasyon dünyasından esinlenen kurgusal pilotlar, uzay gemileri ve gökyüzü sahneleri.' },
  { slug: 'film-dizi', name: 'FİLM / DİZİ', description: 'Sinema ve dizi atmosferini yansıtan özgün sahne ve karakter baskıları.' },
  { slug: 'gaming', name: 'GAMING', description: 'Piksel sanatı ve oyun estetiğiyle tasarlanmış, oyuncular için giyim.' },
  { slug: 'comics', name: 'COMICS', description: 'Çizgi roman kareleri, gürültü efektleri ve süper kahraman havasında tasarımlar.' },
  { slug: 'dark-art', name: 'DARK ART', description: 'Karanlık estetik, gotik çizgiler ve gizemli semboller.' },
  { slug: 'japanese-art', name: 'JAPANESE ART', description: 'Geleneksel Japon sanatından ilham alan dalgalar, maskeler ve mürekkep dokuları.' },
  { slug: 'tokio-riders-club', name: 'TOKIO RIDERS CLUB', description: 'Gece sürüşleri, motor kulüpleri ve neon şehir ışıkları teması.' },
  { slug: 'car-merch', name: 'CAR MERCH', description: 'Otomobil kültürü, garaj estetiği ve yarış pisti grafikleri.' },
  { slug: 'metal', name: 'METAL GRUPLARI', description: 'Ağır müzik kültüründen esinlenen, sert çizgili kurgusal grup logoları.' },
  { slug: 'diger', name: 'DİĞER', description: 'Hiçbir kalıba sığmayan özgün, soyut ve deneysel baskılar.' }
]

interface SeriesDef { slug: string; name: string; theme: string; tagline: string; description: string }
const SERIES: SeriesDef[] = [
  { slug: 'void-pilot', name: 'Void Pilot', theme: 'anime', tagline: 'Boşluğun ötesinde uçuş', description: 'Terk edilmiş bir yıldız kapısından geçen yalnız pilotun hikayesi. Soğuk mavi gökyüzü, neon göstergeler ve devasa makine silüetleri.' },
  { slug: 'neon-ronin', name: 'Neon Ronin', theme: 'japanese-art', tagline: 'Neon yağmurda tek kılıç', description: 'Geleneksel mürekkep çizgilerini neon şehir ışıklarıyla buluşturan gezgin savaşçı serisi.' },
  { slug: 'midnight-courier', name: 'Midnight Courier', theme: 'film-dizi', tagline: 'Gece yarısı teslimat', description: 'Her gece ışıkları sönen bir şehirde gizemli paketler taşıyan kuryenin sinematik hikayesi.' },
  { slug: 'pixel-warden', name: 'Pixel Warden', theme: 'gaming', tagline: 'Her seviye bir nöbet', description: 'Sekiz bitlik dünyaların bekçisi Pixel Warden ile retro oyun estetiği.' },
  { slug: 'captain-static', name: 'Captain Static', theme: 'comics', tagline: 'Statik yüklü kahraman', description: 'Çizgi roman karelerinden fırlayan, elektrik çarpmış kahramanın gürültülü maceraları.' },
  { slug: 'hollow-bloom', name: 'Hollow Bloom', theme: 'dark-art', tagline: 'Karanlıkta açan çiçek', description: 'İçi boş çiçekler, kırık camlar ve gotik desenlerle gölgeli bir bahçe.' },
  { slug: 'chrome-kitsune', name: 'Chrome Kitsune', theme: 'tokio-riders-club', tagline: 'Gece sürüşü başlıyor', description: 'Krom kaplı tilki maskeli sürücülerin neon aydınlatmalı gece yarışları.' },
  { slug: 'rev-syndicate', name: 'Rev Syndicate', theme: 'car-merch', tagline: 'Gaz kökte, kural yok', description: 'Garajdan pist kenarına uzanan yarış kültürü; piston, jant ve egzoz motifleri.' },
  { slug: 'iron-requiem', name: 'Iron Requiem', theme: 'metal', tagline: 'Ağır riff, sert tasarım', description: 'Kurgusal bir ağır müzik topluluğunun sahne ışıklarından sert logolara uzanan serisi.' },
  { slug: 'paper-comet', name: 'Paper Comet', theme: 'diger', tagline: 'Kağıttan bir kuyruklu yıldız', description: 'Katlanmış kağıt, kuyruklu yıldız ve soyut geometri üzerine deneysel bir seri.' }
]

const MOTIFS = ['GÖKYÜZÜ', 'GÖLGE', 'YILDIZ TOZU', 'GECE VARDİYASI', 'KIRIK AYNA', 'ŞAFAK', 'FIRTINA', 'SESSİZ ŞEHİR', 'KÖZ', 'DALGA',
  'MÜHÜR', 'REFLEKS', 'ÇEKİRDEK', 'KOZMİK GEÇİT', 'SİS', 'İZ', 'YANKI', 'ASFALT', 'KIVILCIM', 'NÖBET', 'UYANIŞ', 'EŞİK']

const COLOR_SETS: ProductColor[][] = [
  [{ name: 'Siyah', hex: '#000000' }],
  [{ name: 'Siyah', hex: '#000000' }, { name: 'Beyaz', hex: '#FFFFFF' }],
  [{ name: 'Siyah', hex: '#000000' }, { name: 'Antrasit', hex: '#3A3D40' }]
]
const SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL']

// Ürün fotoğraflarındaki (public/img/photos, `npm run photos`) giysi renkleri; seri/tür başına bir renk
const BLACK: ProductColor = { name: 'Siyah', hex: '#000000' }
const ANTHRACITE: ProductColor = { name: 'Antrasit', hex: '#3A3D40' }
const PHOTO_COLORS: Record<string, ProductColor> = {
  'hollow-bloom': { name: 'Ekru', hex: '#EDE6D6' },
  'paper-comet': { name: 'Gri Melanj', hex: '#B9BBBD' },
  'void-pilot/sweatpant-jogger': { name: 'Lacivert', hex: '#2E3A4F' },
  'void-pilot/short': { name: 'Lacivert', hex: '#2E3A4F' },
  'neon-ronin/sweatpant-jogger': ANTHRACITE, 'neon-ronin/oversize-hoodie': ANTHRACITE,
  'neon-ronin/oversize-tshirt': ANTHRACITE, 'neon-ronin/short': ANTHRACITE,
  'captain-static/oversize-tshirt': ANTHRACITE, 'captain-static/short': ANTHRACITE,
  'captain-static/oversize-hoodie': ANTHRACITE, 'captain-static/sweatpant-jogger': ANTHRACITE,
  'iron-requiem/sweatpant-jogger': ANTHRACITE, 'iron-requiem/oversize-hoodie': ANTHRACITE,
  'iron-requiem/oversize-tshirt': ANTHRACITE, 'iron-requiem/short': ANTHRACITE,
  'midnight-courier/short': ANTHRACITE, 'rev-syndicate/oversize-tshirt': ANTHRACITE,
}
const photoColor = (series: string, type: string): ProductColor =>
  PHOTO_COLORS[`${series}/${type}`] ?? PHOTO_COLORS[series] ?? BLACK
const photoPath = (series: string, type: string, w: 600 | 1200) => `/img/photos/${series}-${type}-${w}.webp`

// ---- Kategoriler ----
// Kutu görselleri: ürün türü için o türün vitrin fotoğrafı, tema için o temanın serisinin hoodie fotoğrafı
const TYPE_SHOWCASE: Record<ProductTypeSlug, string> = {
  'oversize-tshirt': 'void-pilot', 'oversize-hoodie': 'neon-ronin', 'sweatpant-jogger': 'chrome-kitsune', 'short': 'rev-syndicate',
}
const themeImage = (theme: string): string =>
  photoPath(SERIES.find((x) => x.theme === theme)?.slug ?? 'paper-comet', 'oversize-hoodie', 600)
const categories: Category[] = [
  ...TYPES.map((t, i): Category => ({
    id: `cat-${String(i + 1).padStart(2, '0')}`, slug: t.slug, name: t.name, kind: 'type',
    description: `Tüm ${t.short} modelleri: ${t.desc}.`, image: photoPath(TYPE_SHOWCASE[t.slug], t.slug, 600)
  })),
  ...THEMES.map((t, i): Category => ({
    id: `cat-${String(i + 5).padStart(2, '0')}`, slug: t.slug, name: t.name, kind: 'theme',
    description: t.description, image: themeImage(t.slug)
  }))
]
const themeName = (slug: string): string => THEMES.find((t) => t.slug === slug)?.name ?? slug.toUpperCase()

// ---- Seriler ----
const series: Series[] = SERIES.map((s, i) => ({
  id: `ser-${String(i + 1).padStart(2, '0')}`, slug: s.slug, name: s.name, tagline: s.tagline, description: s.description,
  logo: `/img/series/${s.slug}-logo.svg`, banner: `/img/series/${s.slug}.svg`, themeSlug: s.theme
}))

// ---- Ürünler ----
const DESC_OPEN = [
  '{series} evreninden ilham alan {motif} tasarımı, {desc} üzerinde ön baskı olarak yer alıyor.',
  '{series} serisinin {motif} grafiği, {desc} ile günlük stilinize sert bir karakter katıyor.',
  'Soyut çizgilerle hazırlanan {motif} baskısı, {series} koleksiyonunun en dikkat çeken parçalarından biri.',
  '{series} hayranları için tasarlanan {motif} modeli, {desc} formunda sunuluyor.'
]
const DESC_MID = [
  'Siyah zemin üzerinde neon yeşil, beyaz ve kırmızı detaylar yüksek kontrast sağlar.',
  'Baskı, yıkamalarda solmayan dijital teknikle uygulanır ve kumaşa rahat bir his verir.',
  'Geometrik motifler ve ince çizgiler, tasarıma hem sokak hem sanat havası katar.',
  'Kumaş dokusu nefes alır; gün boyu rahat bir kullanım sunar.'
]
const DESC_END = [
  'Siparişe özel üretilir ve 5–7 iş gününde kargoya hazırlanır.',
  'Her parça sipariş sonrası tek tek hazırlanır; üretim süresi 5–7 iş günüdür.',
  'Oversize kalıbı nedeniyle normal bedeninizi seçmeniz önerilir.',
  'Kombinlerde tek başına ya da katmanlı olarak rahatça kullanılabilir.'
]
const fill = (tpl: string, vars: Record<string, string>): string => tpl.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '')

function priceFor(type: ProductTypeSlug): { price: number; oldPrice: number } {
  switch (type) {
    case 'oversize-hoodie': {
      const price = pick([1249, 1249, 1249, 1349])
      return { price, oldPrice: price === 1249 ? 1900 : 2000 }
    }
    case 'sweatpant-jogger': return { price: 999, oldPrice: 1450 }
    case 'short': return { price: 699, oldPrice: 999 }
    default: {
      const price = pick([749, 799, 849, 849, 899, 949, 999, 1049])
      return { price, oldPrice: round50(price * (1.3 + rng() * 0.05)) }
    }
  }
}

interface Draft { series: SeriesDef; motif: string; type: TypeDef }
const drafts: Draft[] = []
for (const s of SERIES) {
  const motifs = shuffle(MOTIFS).slice(0, 16)
  const types = shuffle(TYPES.flatMap((t) => Array<TypeDef>(t.count).fill(t)))
  types.forEach((type, i) => drafts.push({ series: s, motif: motifs[i] as string, type }))
}
const shuffled = shuffle(drafts)

// createdAt: 2026 boyunca dağılmış, en yeniler isNew
const start = Date.parse('2026-01-05T08:00:00Z')
const end = Date.parse('2026-12-20T18:00:00Z')
const createdAts = shuffled.map(() => new Date(start + rng() * (end - start)).toISOString())
const newThreshold = [...createdAts].sort().at(-Math.ceil(shuffled.length * 0.2)) ?? ''

// eski SVG ürün maketleri artık kullanılmıyor
rmSync(join(IMG, 'products'), { recursive: true, force: true })
const products: Product[] = shuffled.map((d, i): Product => {
  const n = i + 1
  const code = `TMT-${String(n).padStart(5, '0')}`
  const name = `${d.series.name.toUpperCase()} ${d.motif} ${d.type.name}`
  // Fotoğraflar gelmeden önce renk ve stok rastgele seçiliyordu. Aynı rastgele sayı sırası korunuyor ki
  // fiyat, puan ve tarih gibi sonraki değerler değişmesin; ilk rengin stokları fotoğraftaki renge aktarılıyor.
  const legacyColors = pick([COLOR_SETS[0], COLOR_SETS[0], COLOR_SETS[0], COLOR_SETS[0], COLOR_SETS[1], COLOR_SETS[2]] as ProductColor[][])
  const { price, oldPrice } = priceFor(d.type.slug)
  const legacyStock = legacyColors.flatMap(() => SIZES.map(() => (rng() < 0.12 ? 0 : int(1, 40))))
  const colors = [photoColor(d.series.slug, d.type.slug)]
  const color = colors[0] as ProductColor
  const variants: ProductVariant[] = SIZES.map((size, k): ProductVariant => ({
    sku: `${code}-${size}-${color.name.slice(0, 3).toLocaleUpperCase('tr')}`, size, color: color.name, stock: legacyStock[k] ?? 0
  }))
  rng() // eski görsel sayısı seçimi; sıra korunsun
  const images: ProductImage[] = [{
    src: photoPath(d.series.slug, d.type.slug, 600),
    large: photoPath(d.series.slug, d.type.slug, 1200),
    alt: `${name} (${color.name})`,
  }]
  const sold = Math.floor(5 + Math.pow(rng(), 2.2) * 900)
  const vars = { series: d.series.name, motif: d.motif.toLocaleLowerCase('tr'), desc: d.type.desc }
  return {
    id: `p-${String(n).padStart(5, '0')}`,
    code,
    slug: slugify(name),
    name,
    type: d.type.slug,
    themes: [d.series.theme],
    seriesSlug: d.series.slug,
    tags: [d.series.name.toUpperCase(), themeName(d.series.theme)],
    description: [fill(pick(DESC_OPEN), vars), fill(pick(DESC_MID), vars), fill(pick(DESC_END), vars)].join(' '),
    details: d.type.details,
    price,
    oldPrice: rng() < 0.15 ? null : oldPrice,
    images,
    colors,
    sizes: SIZES,
    variants,
    isNew: (createdAts[i] as string) >= newThreshold,
    soldCount: sold,
    rating: Math.round((3.6 + rng() * 1.4) * 10) / 10,
    reviewCount: Math.floor(sold * (0.08 + rng() * 0.17)),
    createdAt: createdAts[i] as string
  }
})

if (new Set(products.map((p) => p.slug)).size !== products.length) throw new Error('Yinelenen ürün slug değeri')

// ---- Kampanyalar ----
const byIds = (list: Product[]): string[] => list.map((p) => p.id)
const discounted = products.filter((p) => p.oldPrice !== null)
const campaigns: Campaign[] = [
  { id: 'cmp-01', slug: 'kis-indirimi', title: 'KIŞ İNDİRİMİ', subtitle: 'Seçili ürünlerde %20’ye varan fırsat', description: 'Soğuk günlere özel seçili tişört, hoodie ve eşofmanlarda sezon sonuna kadar geçerli indirim. KIS20 koduyla sepette ek %20 indirim kazanın.',
    banner: '/img/banners/campaign-kis-indirimi.svg', couponCode: 'KIS20', discountRate: 20, productIds: byIds(shuffle(discounted).slice(0, 48)), startsAt: '2026-12-01T00:00:00.000Z', endsAt: '2027-01-15T23:59:59.000Z' },
  { id: 'cmp-02', slug: 'hoodie-haftasi', title: 'HOODIE HAFTASI', subtitle: 'Tüm hoodie modellerinde ek %15', description: 'Bir hafta boyunca tüm oversize hoodie modellerinde HOODIE15 koduyla ek indirim.',
    banner: '/img/banners/campaign-hoodie-haftasi.svg', couponCode: 'HOODIE15', discountRate: 15, productIds: byIds(products.filter((p) => p.type === 'oversize-hoodie')), startsAt: '2026-12-15T00:00:00.000Z', endsAt: '2026-12-31T23:59:59.000Z' },
  { id: 'cmp-03', slug: 'cok-satanlar-firsati', title: 'ÇOK SATANLAR FIRSATI', subtitle: 'En sevilen parçalar tek sayfada', description: 'Mağazamızın en çok satan ürünlerini bir arada keşfedin.',
    banner: '/img/banners/campaign-cok-satanlar-firsati.svg', discountRate: 10, productIds: byIds([...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 36)), startsAt: '2026-11-20T00:00:00.000Z', endsAt: '2027-01-31T23:59:59.000Z' },
  { id: 'cmp-04', slug: 'gece-surusu', title: 'GECE SÜRÜŞÜ', subtitle: 'Tokio Riders ve Car Merch seçkisi', description: 'Motor ve otomobil kültüründen esinlenen tasarımlarda seçili ürünler.',
    banner: '/img/banners/campaign-gece-surusu.svg', discountRate: 12, productIds: byIds(products.filter((p) => p.themes.some((t) => t === 'tokio-riders-club' || t === 'car-merch'))), startsAt: '2026-12-10T00:00:00.000Z', endsAt: '2027-01-10T23:59:59.000Z' }
]

// ---- Bannerlar ----
const banners: Banner[] = [
  { id: 'hero-1', placement: 'home-hero', title: 'VOID PILOT', subtitle: 'Boşluğun ötesinde uçuş: yeni seri yayında', ctaLabel: 'KEŞFET', ctaHref: '/seri/void-pilot', image: '/img/banners/hero-1.svg', order: 1 },
  { id: 'hero-2', placement: 'home-hero', title: 'KIŞ İNDİRİMİ', subtitle: 'Seçili ürünlerde %20’ye varan indirim', ctaLabel: 'FIRSATLARI GÖR', ctaHref: '/kampanya/kis-indirimi', image: '/img/banners/hero-2.svg', order: 2 },
  { id: 'hero-3', placement: 'home-hero', title: 'HOODIE HAFTASI', subtitle: 'Tüm hoodie modellerinde ek indirim', ctaLabel: 'HOODIE’LERİ GÖR', ctaHref: '/kampanya/hoodie-haftasi', image: '/img/banners/hero-3.svg', order: 3 },
  { id: 'hero-4', placement: 'home-hero', title: 'NEON RONIN', subtitle: 'Neon yağmurda tek kılıç', ctaLabel: 'SERİYİ KEŞFET', ctaHref: '/seri/neon-ronin', image: '/img/banners/hero-4.svg', order: 4 },
  { id: 'hero-5', placement: 'home-hero', title: 'OVERSIZE TİŞÖRTLER', subtitle: 'Tüm tişört modelleri 749 TL’den başlayan fiyatlarla', ctaLabel: 'ALIŞVERİŞE BAŞLA', ctaHref: '/koleksiyon/oversize-tshirt', image: '/img/banners/hero-5.svg', order: 5 }
]

// ---- Kupon, kargo, beden tablosu ----
const coupons: Coupon[] = [
  { code: 'HOSGELDIN10', description: 'Yeni üyelere ilk siparişte %10 indirim', type: 'percent', value: 10, minSubtotal: 750 },
  { code: 'KIS20', description: 'Kış indirimi kampanyasında %20 indirim', type: 'percent', value: 20, minSubtotal: 1500 },
  { code: 'HOODIE15', description: 'Hoodie haftasında %15 indirim', type: 'percent', value: 15, minSubtotal: 1200 }
]
const shipping: ShippingOption[] = [
  { id: 'standart', carrier: 'DHL', label: 'Standart Kargo', description: '3.500 TL ve üzeri siparişlerde ücretsiz', price: 129, freeOver: 3500, etaDays: [2, 4] },
  { id: 'hizli', carrier: 'Sürat Kargo', label: 'Hızlı Kargo', description: 'Ücretsiz kargo kapsamı dışındadır', price: 199, freeOver: null, etaDays: [1, 2] }
]
const chartRows = (chest: number, length: number, sleeve: number): SizeChart['rows'] =>
  SIZES.map((size, i) => ({ size, chest: chest + i * 4, length: length + i * 2, sleeve: sleeve + i }))
const sizeCharts: SizeChart[] = [
  { type: 'oversize-tshirt', rows: chartRows(56, 70, 24) },
  { type: 'oversize-hoodie', rows: chartRows(60, 70, 58) },
  // eşofman ve şortta "chest" bel genişliği, "length" paça boyu, "sleeve" paça ağzı ölçüsüdür
  { type: 'sweatpant-jogger', rows: chartRows(38, 100, 14) },
  { type: 'short', rows: chartRows(38, 48, 30) }
]

// ---- Menü ----
const menu: MenuNode[] = [
  { label: 'KATEGORİLER', children: [
    { label: 'ÜRÜN TÜRÜ', children: categories.filter((c) => c.kind === 'type').map((c) => ({ label: c.name, href: `/koleksiyon/${c.slug}` })) },
    { label: 'TEMALAR', children: categories.filter((c) => c.kind === 'theme').map((c) => ({ label: c.name, href: `/koleksiyon/${c.slug}` })) }
  ] },
  { label: 'KOLEKSİYONLAR', children: series.map((s) => ({ label: s.name.toUpperCase(), href: `/seri/${s.slug}` })) }
]

// ---- JSON çıktıları ----
mkdirSync(DATA, { recursive: true })
writeJson('products.json', products)
writeJson('categories.json', categories)
writeJson('series.json', series)
writeJson('campaigns.json', campaigns)
writeJson('banners.json', banners)
writeJson('coupons.json', coupons)
writeJson('shipping.json', shipping)
writeJson('size-charts.json', sizeCharts)
writeJson('menu.json', menu)
writeJson('pages.json', infoPages)
writeJson('faq.json', faqItems)
writeJson('guides.json', guides)

// ---- Kalan SVG'ler ----
for (const dir of ['series', 'categories', 'banners', 'guides']) rmSync(join(IMG, dir), { recursive: true, force: true })
for (const s of series) {
  write(join(IMG, 'series', `${s.slug}.svg`), seriesBannerSvg(s.name, s.tagline, seeded(`b-${s.slug}`)))
  write(join(IMG, 'series', `${s.slug}-logo.svg`), seriesLogoSvg(s.name, seeded(`l-${s.slug}`)))
}
for (const b of banners) write(join(IMG, 'banners', `${b.id}.svg`), bannerSvg(1920, 700, seeded(`h-${b.id}`)))
for (const c of campaigns) write(join(IMG, 'banners', `campaign-${c.slug}.svg`), bannerSvg(1920, 700, seeded(`k-${c.slug}`)))
for (const g of guides) write(join(IMG, 'guides', `${g.slug}.svg`), guideSvg(seeded(`g-${g.slug}`)))

console.log(`Üretildi: ${products.length} ürün, ${categories.length} kategori, ${series.length} seri, ${infoPages.length} bilgi sayfası`)
