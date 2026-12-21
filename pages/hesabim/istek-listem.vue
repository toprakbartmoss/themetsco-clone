<script setup lang="ts">
import type { ProductSummary } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'İstek Listem', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const favorites = useFavoritesStore()
const api = useApi()

const idsKey = computed(() => favorites.ids.join(','))

const { data, status, refresh } = useLazyAsyncData(
  'account-wishlist',
  async () => (idsKey.value ? (await api.get<ProductSummary[]>('/products', { ids: idsKey.value, limit: 48 })).data : []),
  { watch: [idsKey], default: () => [] },
)

// favoriden çıkarılanlar yeniden istek beklemeden listeden düşer; sıra istek listesindeki gibi
const products = computed(() => {
  const byId = new Map(data.value.map(p => [p.id, p]))
  return favorites.ids.map(id => byId.get(id)).filter((p): p is ProductSummary => !!p)
})
const loading = computed(() => status.value === 'pending' && !products.value.length)
const failed = computed(() => status.value === 'error')
</script>

<template>
  <div class="page">
    <PageTitleBar title="İSTEK LİSTEM" :count="favorites.count" />
    <OProductGrid
      :products="products"
      :loading="loading"
      :error="failed"
      empty-title="İstek listen boş"
      empty-description="Beğendiğin ürünlerin kalp ikonuna dokun, burada sakla."
      @retry="refresh()"
    >
      <template #empty-actions>
        <BaseButton to="/yeni-gelenler">ALIŞVERİŞE BAŞLA</BaseButton>
      </template>
    </OProductGrid>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
</style>
