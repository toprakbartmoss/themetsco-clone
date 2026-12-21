<script setup lang="ts">
import type { ProductQuery, Series } from '~/types'

const route = useRoute()
const router = useRouter()
const { get } = useApi()
const catalog = useCatalogStore()

const slug = computed(() => String(route.params.slug))

const { data: series } = await useAsyncData(
  () => `series-${slug.value}`,
  async () => (await get<Series>(`/series/${slug.value}`).catch(() => null))?.data ?? null,
  { watch: [slug] },
)
if (!series.value) {
  throw createError({ statusCode: 404, statusMessage: 'Seri bulunamadı', fatal: true })
}

const { ready, items, meta, hasMore, loadMore, loadingMore, status, refresh } = useProductList(
  `list-seri-${slug.value}`,
  () => ({ series: slug.value }),
)
await ready

const others = computed(() => catalog.series.filter(s => s.slug !== slug.value))

const filters = computed<ProductQuery>({
  get: () => queryFromRoute(route.query),
  set: (q) => router.push({ query: routeFromQuery(q) }),
})

usePageSeo(() => ({
  title: `${series.value?.name ?? ''} Serisi`,
  description: series.value?.description ?? '',
  image: series.value?.banner,
}))
</script>

<template>
  <div v-if="series" class="sr">
    <section class="sr__hero">
      <BaseImage :src="series.banner" :alt="series.name" ratio="21/9" class="sr__banner" />
      <div class="sr__overlay">
        <div class="container sr__inner">
          <BaseImage :src="series.logo" :alt="`${series.name} logosu`" ratio="1/1" class="sr__logo" />
          <div class="sr__text">
            <p class="sr__tagline">{{ series.tagline }}</p>
            <h2 class="sr__name">{{ series.name }}</h2>
            <p class="sr__desc">{{ series.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <div class="sr__list container">
      <div class="sr__bar">
        <PageTitleBar :title="`${series.name.toUpperCase()} ÜRÜNLERİ`" :count="meta?.total" back-to="/seri" />
        <OFilterPanel v-model="filters" hide-series />
      </div>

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

    <section v-if="others.length" class="sr__others container">
      <SectionHeader title="DİĞER SERİLER" link-to="/seri" />
      <ul class="sr__links">
        <li v-for="s in others" :key="s.slug">
          <NuxtLink :to="`/seri/${s.slug}`" class="sr__link">
            <BaseImage :src="s.logo" :alt="s.name" ratio="1/1" />
            <span>{{ s.name }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.sr { display: flex; flex-direction: column; gap: 32px; }
.sr__hero { position: relative; }
.sr__banner { width: 100%; min-height: 280px; }
.sr__banner :deep(img) { width: 100%; height: 100%; object-fit: cover; }
.sr__overlay { position: absolute; inset: 0; display: flex; align-items: flex-end; background: linear-gradient(to top, var(--c-bg), transparent 70%); }
.sr__inner { display: flex; align-items: flex-end; gap: 16px; padding-bottom: 20px; }
.sr__logo { width: 72px; flex: none; border: 1px solid var(--c-border-strong); }
.sr__text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.sr__tagline { font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); text-transform: uppercase; color: var(--c-accent); }
.sr__name { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.sr__desc { display: none; max-width: 640px; font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.sr__list { display: flex; flex-direction: column; gap: 16px; }
.sr__bar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.sr__others { display: flex; flex-direction: column; gap: 16px; }
.sr__links { display: grid; grid-auto-flow: column; grid-auto-columns: 120px; gap: var(--gap); overflow-x: auto; scrollbar-width: none; list-style: none; padding: 0; margin: 0; }
.sr__link { display: flex; flex-direction: column; gap: 8px; padding: 8px; border: 1px solid var(--c-border); background: var(--c-surface-1); text-align: center; font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); text-transform: uppercase; }
.sr__link:hover { border-color: var(--c-accent); color: var(--c-accent); }
@media (min-width: 768px) {
  .sr__banner { min-height: 340px; }
  .sr__desc { display: block; }
  .sr__logo { width: 96px; }
  .sr__name { font-size: var(--fs-2xl); }
  .sr__bar { grid-template-columns: minmax(0, 1fr) auto; }
}
@media (min-width: 1200px) {
  .sr__links { grid-auto-flow: row; grid-template-columns: repeat(10, 1fr); grid-auto-columns: auto; overflow: visible; }
}
</style>
