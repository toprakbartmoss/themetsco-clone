import type { Product, ProductQuery, ProductSummary, PageMeta, Size, ProductSort, ProductTypeSlug } from '~/types'
import type { LocationQuery } from 'vue-router'

const SORTS: ProductSort[] = ['yeni', 'fiyat-artan', 'fiyat-azalan', 'cok-satan', 'indirim']
const SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL']
const TYPES: ProductTypeSlug[] = ['oversize-tshirt', 'oversize-hoodie', 'sweatpant-jogger', 'short']

type QueryValue = LocationQuery[string] | undefined

function str(v: QueryValue): string | undefined {
  const s = Array.isArray(v) ? v[0] : v
  return s ?? undefined
}
function num(v: QueryValue): number | undefined {
  const s = str(v)
  const n = s ? Number(s) : NaN
  return Number.isFinite(n) ? n : undefined
}

/** URL query (?sirala=&beden=&tur=&seri=&min=&max=&sayfa=) → ProductQuery */
export function queryFromRoute(q: LocationQuery): ProductQuery {
  const sort = str(q.sirala)
  const size = str(q.beden)
  const type = str(q.tur)
  return {
    sort: SORTS.includes(sort as ProductSort) ? (sort as ProductSort) : undefined,
    size: SIZES.includes(size as Size) ? (size as Size) : undefined,
    type: TYPES.includes(type as ProductTypeSlug) ? (type as ProductTypeSlug) : undefined,
    series: str(q.seri),
    minPrice: num(q.min),
    maxPrice: num(q.max),
  }
}

/** ProductQuery → URL query (hedef sitedeki Türkçe parametre adlarıyla) */
export function routeFromQuery(p: ProductQuery): Record<string, string> {
  const out: Record<string, string> = {}
  if (p.sort) out.sirala = p.sort
  if (p.size) out.beden = p.size
  if (p.type) out.tur = p.type
  if (p.series) out.seri = p.series
  if (p.minPrice !== undefined) out.min = String(p.minPrice)
  if (p.maxPrice !== undefined) out.max = String(p.maxPrice)
  return out
}

/**
 * Sayfalı ürün listesi. İlk sayfa SSR'de gelir; "Daha fazla ürün" sonraki sayfaları ekler.
 * `base` sayfanın sabit filtresi (ör. { type: 'oversize-tshirt' }), URL'deki filtreler üstüne eklenir.
 */
export function useProductList(key: string, base: () => ProductQuery, endpoint = '/products') {
  const route = useRoute()
  const { get } = useApi()
  const query = computed<ProductQuery>(() => ({ ...base(), ...queryFromRoute(route.query) }))

  const items = ref<ProductSummary[]>([])
  const meta = ref<PageMeta | null>(null)
  const loadingMore = ref(false)

  const asyncData = useAsyncData(
    key,
    async () => {
      const res = await get<ProductSummary[]>(endpoint, { ...query.value, page: 1 })
      return res
    },
    { watch: [query] },
  )

  watch(
    asyncData.data,
    (res) => {
      items.value = res?.data ?? []
      meta.value = res?.meta ?? null
    },
    { immediate: true },
  )

  const hasMore = computed(() => !!meta.value && meta.value.page < meta.value.totalPages)

  async function loadMore() {
    if (!meta.value || !hasMore.value || loadingMore.value) return
    loadingMore.value = true
    try {
      const res = await get<ProductSummary[]>(endpoint, { ...query.value, page: meta.value.page + 1 })
      items.value = [...items.value, ...res.data]
      meta.value = res.meta ?? meta.value
    } finally {
      loadingMore.value = false
    }
  }

  return {
    items,
    meta,
    query,
    hasMore,
    loadMore,
    loadingMore,
    status: asyncData.status,
    error: asyncData.error,
    refresh: asyncData.refresh,
  }
}

export function useProduct(slug: () => string) {
  const { get } = useApi()
  return useAsyncData(
    () => `product-${slug()}`,
    async () => (await get<Product>(`/products/${slug()}`)).data,
    { watch: [slug] },
  )
}
