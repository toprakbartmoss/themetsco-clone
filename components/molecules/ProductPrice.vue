<script setup lang="ts">
const props = withDefaults(defineProps<{
  price: number
  oldPrice?: number | null
  showVat?: boolean
  showDiscount?: boolean
  size?: 'sm' | 'lg'
}>(), { oldPrice: null, showVat: false, showDiscount: false, size: 'sm' })

const discount = computed(() => (props.oldPrice && props.oldPrice > props.price ? Math.round((1 - props.price / props.oldPrice) * 100) : 0))
</script>

<template>
  <div class="pp" :class="`pp--${size}`">
    <div class="pp__row">
      <PriceText v-if="oldPrice && oldPrice > price" :amount="oldPrice" variant="old" class="pp__old" />
      <PriceText :amount="price" variant="current" class="pp__now" />
      <BaseBadge v-if="showDiscount && discount > 0" variant="discount">-{{ discount }}%</BaseBadge>
    </div>
    <span v-if="showVat" class="pp__vat">KDV DAHİL</span>
  </div>
</template>

<style scoped>
.pp { display: flex; flex-direction: column; gap: 4px; }
.pp__row { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.pp--sm .pp__now { font-size: 1.1875rem; }
.pp--sm .pp__old { font-size: 0.75rem; font-weight: 400; }
.pp--lg .pp__now { font-size: 1.5625rem; }
.pp--lg .pp__old { font-size: 0.9375rem; font-weight: 400; }
.pp__vat { font-size: var(--fs-xs); font-weight: 600; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
</style>
