<script setup lang="ts">
import type { Order, OrderStatus } from '~/types'

const props = defineProps<{ order: Order; to: string }>()

const STATUS: Record<OrderStatus, { label: string; variant: 'new' | 'neutral' | 'accent' }> = {
  'alindi': { label: 'Sipariş alındı', variant: 'neutral' },
  'uretimde': { label: 'Üretimde', variant: 'new' },
  'kargoda': { label: 'Kargoda', variant: 'new' },
  'teslim-edildi': { label: 'Teslim edildi', variant: 'accent' },
  'iptal': { label: 'İptal edildi', variant: 'neutral' },
}

const dateFmt = new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })
const date = computed(() => dateFmt.format(new Date(props.order.createdAt)))
const status = computed(() => STATUS[props.order.status])
const itemCount = computed(() => props.order.items.reduce((n, i) => n + i.quantity, 0))
</script>

<template>
  <NuxtLink :to="to" class="row">
    <div class="row__thumbs">
      <BaseImage v-for="i in order.items.slice(0, 3)" :key="i.key" :src="i.image" :alt="i.name" ratio="4/5" class="row__thumb" />
    </div>
    <div class="row__main">
      <p class="row__id">Sipariş #{{ order.id.slice(0, 8).toUpperCase() }}</p>
      <p class="row__meta">{{ date }} · {{ itemCount }} ürün</p>
    </div>
    <BaseBadge :variant="status.variant">{{ status.label }}</BaseBadge>
    <PriceText :amount="order.total" class="row__total" />
    <BaseIcon name="chevron-right" :size="18" class="row__go" />
  </NuxtLink>
</template>

<style scoped>
.row { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px 16px; padding: 14px; background: var(--c-surface-1); border: 1px solid var(--c-border); transition: border-color 0.15s var(--ease); }
.row:hover { border-color: var(--c-accent); }
.row__thumbs { display: flex; gap: 4px; }
.row__thumb { width: 44px; }
.row__id { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.row__meta { font-size: var(--fs-xs); color: var(--c-text-muted); }
.row__go { display: none; color: var(--c-text-muted); }
@media (min-width: 768px) {
  .row { grid-template-columns: auto 1fr auto auto auto; }
  .row__go { display: block; }
}
</style>
