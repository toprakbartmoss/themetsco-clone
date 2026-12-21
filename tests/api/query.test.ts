import { describe, expect, it } from 'vitest'
import type { Product, ProductQuery, ProductTypeSlug, Size } from '../../types'
import { HttpError } from '../../server-api/src/lib/errors'
import { parseLimit, parseProductQuery } from '../../server-api/src/lib/parse'
import { MAX_LIMIT, queryProducts } from '../../server-api/src/lib/query'

const SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL']

function make(n: number, over: Partial<Product> = {}): Product {
  return {
    id: `p-${n}`, code: `TMT-${n}`, slug: `urun-${n}`, name: `ÜRÜN ${n}`, type: 'oversize-tshirt', themes: ['anime'],
    seriesSlug: 'void-pilot', tags: ['VOID PILOT', 'ANIME'], description: 'x', details: [], price: 800, oldPrice: null,
    images: [{ src: '/a.svg', alt: 'a' }], colors: [{ name: 'Siyah', hex: '#000000' }], sizes: SIZES, variants: [],
    isNew: false, soldCount: 0, rating: 4, reviewCount: 0, createdAt: '2026-01-01T00:00:00.000Z', ...over
  }
}

const hoodie: ProductTypeSlug = 'oversize-hoodie'
const catalog: Product[] = [
  make(1, { price: 749, oldPrice: 1000, soldCount: 50, createdAt: '2026-03-01T00:00:00.000Z', name: 'VOID PILOT GÖKYÜZÜ OVERSIZE TİŞÖRT' }),
  make(2, { price: 1249, oldPrice: 1900, type: hoodie, soldCount: 300, createdAt: '2026-05-01T00:00:00.000Z', themes: ['gaming'], seriesSlug: 'pixel-warden', tags: ['PIXEL WARDEN', 'GAMING'] }),
  make(3, { price: 999, soldCount: 10, createdAt: '2026-02-01T00:00:00.000Z', sizes: ['S', 'M'] }),
  make(4, { price: 699, oldPrice: 799, type: 'short', soldCount: 120, createdAt: '2026-07-01T00:00:00.000Z' }),
  make(5, { price: 1049, soldCount: 70, createdAt: '2026-06-01T00:00:00.000Z', themes: ['gaming'] })
]
const ids = (q: ProductQuery): string[] => queryProducts(catalog, q).data.map((p) => p.id)

describe('queryProducts filtreleri', () => {
  it('filtre yoksa hepsini döner', () => expect(ids({})).toHaveLength(5))
  it('türe göre', () => expect(ids({ type: hoodie })).toEqual(['p-2']))
  it('temaya göre', () => expect(ids({ theme: 'gaming', sort: 'fiyat-artan' })).toEqual(['p-5', 'p-2']))
  it('seriye göre', () => expect(ids({ series: 'pixel-warden' })).toEqual(['p-2']))
  it('bedene göre', () => expect(ids({ size: 'XXL' })).not.toContain('p-3'))
  it('fiyat aralığına göre', () => expect(ids({ minPrice: 750, maxPrice: 1000, sort: 'fiyat-artan' })).toEqual(['p-3']))
  it('onSale yalnız indirimli ürünleri döner', () => expect(ids({ onSale: true, sort: 'fiyat-artan' })).toEqual(['p-4', 'p-1', 'p-2']))
  it('ids ile seçer', () => expect(ids({ ids: ['p-3', 'p-5'], sort: 'fiyat-artan' })).toEqual(['p-3', 'p-5']))
  it('Türkçe duyarlı arama: büyük/küçük harf', () => expect(ids({ q: 'tişört' })).toEqual(['p-1']))
  it('arama aksansız yazımı da eşler', () => expect(ids({ q: 'gokyuzu tisort' })).toEqual(['p-1']))
  it('arama etiketleri kapsar', () => expect(ids({ q: 'pixel' })).toEqual(['p-2']))
  it('filtreler birleşir', () => expect(ids({ theme: 'gaming', onSale: true })).toEqual(['p-2']))
  it('sonuç yoksa boş liste ve totalPages 1', () => {
    const r = queryProducts(catalog, { q: 'yokboylebirsey' })
    expect(r.data).toEqual([])
    expect(r.meta).toMatchObject({ total: 0, totalPages: 1 })
  })
  it('özet ürün açıklama ve varyant içermez', () => {
    const first = queryProducts(catalog, {}).data[0] as unknown as Record<string, unknown>
    expect(first).not.toHaveProperty('description')
    expect(first).not.toHaveProperty('variants')
  })
})

describe('queryProducts sıralama', () => {
  it('varsayılan: en yeni önce', () => expect(ids({})).toEqual(['p-4', 'p-5', 'p-2', 'p-1', 'p-3']))
  it('fiyat artan', () => expect(ids({ sort: 'fiyat-artan' })).toEqual(['p-4', 'p-1', 'p-3', 'p-5', 'p-2']))
  it('fiyat azalan', () => expect(ids({ sort: 'fiyat-azalan' })).toEqual(['p-2', 'p-5', 'p-3', 'p-1', 'p-4']))
  it('çok satan', () => expect(ids({ sort: 'cok-satan' })).toEqual(['p-2', 'p-4', 'p-5', 'p-1', 'p-3']))
  it('indirim oranı: oran büyük olan önce, indirimsizler sonda', () => expect(ids({ sort: 'indirim' })).toEqual(['p-2', 'p-1', 'p-4', 'p-3', 'p-5']))
  it('girdiyi değiştirmez', () => {
    const before = catalog.map((p) => p.id)
    queryProducts(catalog, { sort: 'fiyat-azalan' })
    expect(catalog.map((p) => p.id)).toEqual(before)
  })
})

describe('queryProducts sayfalama', () => {
  const many = Array.from({ length: 30 }, (_, i) => make(i + 1, { price: 700 + i }))
  it('varsayılan limit 12', () => {
    const r = queryProducts(many, {})
    expect(r.data).toHaveLength(12)
    expect(r.meta).toEqual({ page: 1, limit: 12, total: 30, totalPages: 3 })
  })
  it('son sayfa kalanı döner', () => expect(queryProducts(many, { page: 3 }).data).toHaveLength(6))
  it('aralık dışı sayfa boş döner', () => expect(queryProducts(many, { page: 9 }).data).toEqual([]))
  it('limit en fazla 48', () => expect(queryProducts(many, { limit: 500 }).meta.limit).toBe(MAX_LIMIT))
  it('sayfalar çakışmaz', () => {
    const a = queryProducts(many, { page: 1, limit: 10, sort: 'fiyat-artan' }).data.map((p) => p.id)
    const b = queryProducts(many, { page: 2, limit: 10, sort: 'fiyat-artan' }).data.map((p) => p.id)
    expect(a.filter((id) => b.includes(id))).toEqual([])
  })
})

describe('parseProductQuery', () => {
  const bad = (raw: Record<string, unknown>) => {
    try {
      parseProductQuery(raw)
    } catch (e) {
      return e
    }
    return null
  }

  it('geçerli sorguyu çevirir', () => {
    expect(parseProductQuery({ type: 'short', size: 'XL', minPrice: '500', maxPrice: '900', onSale: 'true', sort: 'indirim', page: '2', limit: '24', ids: 'a, b' }))
      .toEqual({ type: 'short', size: 'XL', minPrice: 500, maxPrice: 900, onSale: true, sort: 'indirim', page: 2, limit: 24, ids: ['a', 'b'] })
  })
  it('boş sorgu boş nesne döner', () => expect(parseProductQuery({})).toEqual({}))
  it.each([
    [{ page: 'abc' }],
    [{ page: '0' }],
    [{ page: '1.5' }],
    [{ limit: '0' }],
    [{ limit: '49' }],
    [{ sort: 'rastgele' }],
    [{ type: 'ceket' }],
    [{ size: 'XS' }],
    [{ minPrice: 'x' }],
    [{ minPrice: '-5' }],
    [{ minPrice: '900', maxPrice: '100' }],
    [{ onSale: 'belki' }],
    [{ q: ['a', 'b'] }]
  ])('geçersiz sorgu 400 fırlatır: %j', (raw) => {
    const err = bad(raw)
    expect(err).toBeInstanceOf(HttpError)
    expect(err).toMatchObject({ status: 400, code: 'BAD_REQUEST' })
  })
  it('parseLimit varsayılanı kullanır ve doğrular', () => {
    expect(parseLimit({}, 8)).toBe(8)
    expect(parseLimit({ limit: '5' })).toBe(5)
    expect(() => parseLimit({ limit: 'x' })).toThrow(HttpError)
  })
})
