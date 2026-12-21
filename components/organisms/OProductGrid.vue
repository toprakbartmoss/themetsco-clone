<script setup lang="ts">
import type { ProductSummary } from '~/types'

/** Ürün ızgarası: yükleme (skeleton), hata ve boş durumlarıyla birlikte */
withDefaults(defineProps<{
  products: ProductSummary[]
  loading?: boolean
  error?: boolean
  skeletonCount?: number
  emptyTitle?: string
  emptyDescription?: string
}>(), { loading: false, error: false, skeletonCount: 8, emptyTitle: 'Ürün bulunamadı', emptyDescription: 'Filtreleri değiştirip tekrar deneyebilirsin.' })

defineEmits<{ retry: [] }>()
</script>

<template>
  <div v-if="loading" class="grid" aria-busy="true" aria-label="Ürünler yükleniyor">
    <div v-for="i in skeletonCount" :key="i" class="grid__skeleton">
      <BaseSkeleton height="0" class="grid__skeleton-img" />
      <BaseSkeleton variant="text" width="80%" />
      <BaseSkeleton variant="text" width="40%" />
    </div>
  </div>

  <EmptyState v-else-if="error" icon="alert" title="Ürünler yüklenemedi" description="Bağlantı sorunu olabilir.">
    <BaseButton variant="secondary" @click="$emit('retry')">TEKRAR DENE</BaseButton>
  </EmptyState>

  <EmptyState v-else-if="!products.length" icon="search" :title="emptyTitle" :description="emptyDescription">
    <slot name="empty-actions" />
  </EmptyState>

  <div v-else class="grid">
    <OProductCard v-for="p in products" :key="p.id" :product="p" />
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gap); }
.grid__skeleton { display: flex; flex-direction: column; gap: 10px; padding-bottom: 12px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.grid__skeleton-img { aspect-ratio: 4 / 5; height: auto !important; }
@media (min-width: 768px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
</style>
