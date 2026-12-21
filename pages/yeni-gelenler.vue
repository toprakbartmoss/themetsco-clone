<script setup lang="ts">
import type { ProductQuery } from '~/types'

const route = useRoute()
const router = useRouter()

const { ready, items, meta, hasMore, loadMore, loadingMore, status, refresh } = useProductList(
  'list-yeni-gelenler',
  () => ({ sort: 'yeni' }),
)
await ready

const filters = computed<ProductQuery>({
  get: () => queryFromRoute(route.query),
  set: (q) => router.push({ query: routeFromQuery(q) }),
})

usePageSeo(() => ({
  title: 'Yeni Gelenler',
  description: 'En son eklenen oversize tişört, hoodie, eşofman ve şort modelleri. Yeni sezon parçalarını ilk sen keşfet.',
}))
</script>

<template>
  <div class="list container">
    <div class="list__bar">
      <PageTitleBar title="YENİ GELENLER" :count="meta?.total" show-back @back="router.back()" />
      <OFilterPanel v-model="filters" />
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
</template>

<style scoped>
.list { display: flex; flex-direction: column; gap: 16px; }
.list__bar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
@media (min-width: 768px) {
  .list__bar { grid-template-columns: minmax(0, 1fr) auto; }
}
</style>
