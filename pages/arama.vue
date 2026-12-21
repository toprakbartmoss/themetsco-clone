<script setup lang="ts">
import type { ProductQuery } from '~/types'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()

const q = computed(() => {
  const v = route.query.q
  return (Array.isArray(v) ? v[0] : v)?.trim() ?? ''
})

const term = ref(q.value)
watch(q, (v) => { term.value = v })

function submit(value: string) {
  router.push({ query: value ? { q: value } : {} })
}

const { ready, items, meta, hasMore, loadMore, loadingMore, status, refresh } = useProductList(
  'search',
  () => ({ q: q.value }),
  '/search',
)
// q yokken API 400 döner; ilk render için yine de beklenir, hata durumu aşağıda ele alınır
await ready.catch(() => undefined)

const filters = computed<ProductQuery>({
  get: () => queryFromRoute(route.query),
  set: (f) => router.push({ query: { ...routeFromQuery(f), ...(q.value ? { q: q.value } : {}) } }),
})

const popular = computed(() => catalog.productTypes.slice(0, 4))

usePageSeo(() => ({
  title: q.value ? `“${q.value}” arama sonuçları` : 'Arama',
  description: q.value
    ? `“${q.value}” için ürün arama sonuçları.`
    : 'Ürün, seri veya kategori ara.',
}))
useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
</script>

<template>
  <div class="search container">
    <SearchInput v-model="term" @submit="submit" @clear="submit('')" />

    <EmptyState v-if="!q" icon="search" title="Ne aramıştın?" description="Ürün adı, seri veya kategori yazarak arayabilirsin.">
      <BaseButton v-for="c in popular" :key="c.slug" variant="secondary" :to="`/koleksiyon/${c.slug}`">{{ c.name }}</BaseButton>
      <BaseButton variant="secondary" to="/koleksiyon/tum-urunler">TÜM ÜRÜNLER</BaseButton>
    </EmptyState>

    <template v-else>
      <div class="search__bar">
        <PageTitleBar :title="`“${q}” için sonuçlar`" :count="meta?.total" />
        <OFilterPanel v-model="filters" />
      </div>

      <EmptyState
        v-if="status === 'success' && !items.length"
        icon="search"
        title="Sonuç bulunamadı"
        description="Yazımı kontrol edebilir ya da daha genel bir kelime deneyebilirsin."
      >
        <BaseButton variant="secondary" to="/koleksiyon/tum-urunler">TÜM ÜRÜNLER</BaseButton>
        <BaseButton variant="secondary" to="/yeni-gelenler">YENİ GELENLER</BaseButton>
      </EmptyState>

      <template v-else>
        <OProductGrid
          :products="items"
          :loading="status === 'pending' && !items.length"
          :error="status === 'error'"
          @retry="refresh()"
        />
        <LoadMore :shown="hasMore" :loading="loadingMore" @load="loadMore" />
      </template>
    </template>
  </div>
</template>

<style scoped>
.search { display: flex; flex-direction: column; gap: 16px; }
.search__bar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
@media (min-width: 768px) {
  .search__bar { grid-template-columns: minmax(0, 1fr) auto; }
}
</style>
