<script setup lang="ts">
import type { Category, ProductQuery, ProductTypeSlug } from '~/types'

const route = useRoute()
const router = useRouter()
const { get } = useApi()

const slug = computed(() => String(route.params.slug))
const isAll = computed(() => slug.value === 'tum-urunler')

// kategori bilgisi (TÜM ÜRÜNLER sanal kategoridir)
const { data: category } = await useAsyncData(
  () => `category-${slug.value}`,
  async () => {
    if (isAll.value) return null
    return (await get<Category>(`/categories/${slug.value}`)).data
  },
  { watch: [slug] },
)
if (!isAll.value && !category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })
}

const baseQuery = (): ProductQuery => {
  const c = category.value
  if (!c) return {}
  return c.kind === 'type' ? { type: c.slug as ProductTypeSlug } : { theme: c.slug }
}

const { ready, items, meta, hasMore, loadMore, loadingMore, status, refresh } = useProductList(
  `list-${slug.value}`,
  baseQuery,
)
await ready

const title = computed(() => category.value?.name ?? 'TÜM ÜRÜNLER')

const filters = computed<ProductQuery>({
  get: () => queryFromRoute(route.query),
  set: (q) => router.push({ query: routeFromQuery(q) }),
})

usePageSeo(() => ({
  title: `${displayCase(title.value)} Modelleri`,
  description: category.value?.description ?? 'Tüm oversize tişört, hoodie, eşofman ve şort modelleri. Siparişe özel üretim.',
  image: category.value?.image,
}))
</script>

<template>
  <div class="list container">
    <div class="list__bar">
      <PageTitleBar :title="title" :count="meta?.total" show-back @back="router.back()" />
      <OFilterPanel v-model="filters" :hide-type="category?.kind === 'type'" />
    </div>

    <p v-if="category?.description" class="list__desc">{{ category.description }}</p>

    <OProductGrid
      :products="items"
      :loading="status === 'pending' && !items.length"
      :error="status === 'error'"
      @retry="refresh()"
    >
      <template #empty-actions>
        <BaseButton variant="secondary" @click="filters = {}">FİLTRELERİ TEMİZLE</BaseButton>
      </template>
    </OProductGrid>

    <LoadMore :shown="hasMore" :loading="loadingMore" @load="loadMore" />
  </div>
</template>

<style scoped>
.list { display: flex; flex-direction: column; gap: 16px; }
.list__bar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.list__desc { color: var(--c-text-muted); font-size: var(--fs-sm); max-width: 760px; }
@media (min-width: 768px) {
  .list__bar { grid-template-columns: minmax(0, 1fr) auto; }
}
</style>
