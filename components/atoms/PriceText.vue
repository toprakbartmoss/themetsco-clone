<script setup lang="ts">
const props = withDefaults(defineProps<{ amount: number; variant?: 'current' | 'old' }>(), { variant: 'current' })

const formatter = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
const text = computed(() => `₺${formatter.format(props.amount)}`)
</script>

<template>
  <span class="price" :class="`price--${variant}`">
    <span v-if="variant === 'old'" class="sr-only">Eski fiyat:</span>{{ text }}
  </span>
</template>

<style scoped>
.price { font-weight: 700; font-variant-numeric: tabular-nums; }
.price--current { color: var(--c-accent); }
.price--old { color: var(--c-text-muted); font-weight: 500; text-decoration: line-through; }
</style>
