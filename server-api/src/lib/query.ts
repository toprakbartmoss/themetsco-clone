import type { Paginated, Product, ProductQuery, ProductSort, ProductSummary } from '../../../types'

export const DEFAULT_LIMIT = 12
export const MAX_LIMIT = 48

const FOLD_MAP: Record<string, string> = { ı: 'i', ş: 's', ç: 'c', ğ: 'g', ö: 'o', ü: 'u' }

/** Türkçe küçük harf + aksan katlama: "TİŞÖRT" ile "tisort" eşleşir */
export const fold = (text: string): string =>
  text.toLocaleLowerCase('tr').replace(/[ışçğöü]/g, (c) => FOLD_MAP[c] ?? c)

export const toSummary = (p: Product): ProductSummary => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  type: p.type,
  tags: p.tags,
  price: p.price,
  oldPrice: p.oldPrice,
  images: p.images,
  isNew: p.isNew,
  sizes: p.sizes,
  colors: p.colors,
  rating: p.rating,
  reviewCount: p.reviewCount
})

export const isOnSale = (p: Pick<Product, 'price' | 'oldPrice'>): boolean => p.oldPrice !== null && p.oldPrice > p.price

const discountRatio = (p: Product): number => (p.oldPrice !== null && p.oldPrice > p.price ? (p.oldPrice - p.price) / p.oldPrice : 0)

const comparators: Record<ProductSort, (a: Product, b: Product) => number> = {
  yeni: (a, b) => b.createdAt.localeCompare(a.createdAt),
  'fiyat-artan': (a, b) => a.price - b.price,
  'fiyat-azalan': (a, b) => b.price - a.price,
  'cok-satan': (a, b) => b.soldCount - a.soldCount,
  indirim: (a, b) => discountRatio(b) - discountRatio(a)
}

export function sortProducts(list: Product[], sort: ProductSort = 'yeni'): Product[] {
  const cmp = comparators[sort]
  // eşit değerlerde id ile sabit sıra
  return [...list].sort((a, b) => cmp(a, b) || a.id.localeCompare(b.id))
}

export function filterProducts(list: Product[], query: ProductQuery): Product[] {
  const q = query.q ? fold(query.q.trim()) : ''
  const ids = query.ids ? new Set(query.ids) : null
  return list.filter((p) => {
    if (query.type && p.type !== query.type) return false
    if (query.theme && !p.themes.includes(query.theme)) return false
    if (query.series && p.seriesSlug !== query.series) return false
    if (query.size && !p.sizes.includes(query.size)) return false
    if (query.minPrice !== undefined && p.price < query.minPrice) return false
    if (query.maxPrice !== undefined && p.price > query.maxPrice) return false
    if (query.onSale && !isOnSale(p)) return false
    if (ids && !ids.has(p.id)) return false
    if (q) {
      const haystack = fold([p.name, p.code, ...p.tags].join(' '))
      if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false
    }
    return true
  })
}

export function paginate<T>(list: T[], page = 1, limit = DEFAULT_LIMIT): Paginated<T> {
  const safeLimit = Math.min(Math.max(Math.floor(limit), 1), MAX_LIMIT)
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / safeLimit))
  const safePage = Math.max(Math.floor(page), 1)
  const start = (safePage - 1) * safeLimit
  return { data: list.slice(start, start + safeLimit), meta: { page: safePage, limit: safeLimit, total, totalPages } }
}

export function queryProducts(products: Product[], query: ProductQuery): Paginated<ProductSummary> {
  const sorted = sortProducts(filterProducts(products, query), query.sort)
  const result = paginate(sorted, query.page, query.limit)
  return { data: result.data.map(toSummary), meta: result.meta }
}
