<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; size?: number; showValue?: boolean }>(), { size: 14, showValue: false })

const STAR = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'
const HALF = 'M12 2v15.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'

const clamped = computed(() => Math.min(5, Math.max(0, props.value)))
const stars = computed(() => [1, 2, 3, 4, 5].map((n) => {
  const diff = clamped.value - n + 1
  return diff >= 0.75 ? 'full' : diff >= 0.25 ? 'half' : 'empty'
}))
const text = computed(() => clamped.value.toFixed(1).replace('.', ','))
</script>

<template>
  <span class="rating" role="img" :aria-label="`5 üzerinden ${text} puan`">
    <svg
      v-for="(s, i) in stars"
      :key="i"
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
      stroke-linejoin="round"
      aria-hidden="true"
      :class="s === 'empty' ? 'rating__star rating__star--empty' : 'rating__star'"
      :fill="s === 'full' ? 'currentColor' : 'none'"
    >
      <path :d="STAR" />
      <path v-if="s === 'half'" :d="HALF" fill="currentColor" stroke="none" />
    </svg>
    <span v-if="showValue" class="rating__value" aria-hidden="true">{{ text }}</span>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; align-items: center; gap: 2px; color: var(--c-accent); }
.rating__star--empty { color: var(--c-text-dim); }
.rating__value { margin-left: 6px; font-size: var(--fs-sm); font-weight: 600; color: var(--c-text-muted); }
</style>
