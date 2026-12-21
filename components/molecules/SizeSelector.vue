<script setup lang="ts">
import type { Size } from '~/types'

withDefaults(defineProps<{ sizes: Size[]; disabledSizes?: Size[]; label?: string }>(), { disabledSizes: () => [], label: 'BEDEN' })
const model = defineModel<Size | null>({ default: null })
const uid = useId()
</script>

<template>
  <div class="sel">
    <p :id="`sizes-${uid}`" class="sel__label"><SectionMarker />{{ label }}</p>
    <div class="sel__list" role="group" :aria-labelledby="`sizes-${uid}`">
      <SizeChip v-for="s in sizes" :key="s" :label="s" :selected="model === s" :disabled="disabledSizes.includes(s)" @click="model = s" />
    </div>
  </div>
</template>

<style scoped>
.sel { display: flex; flex-direction: column; gap: 10px; }
.sel__label { display: flex; align-items: center; gap: 8px; font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps); text-transform: uppercase; }
.sel__list { display: grid; grid-template-columns: repeat(auto-fit, minmax(48px, 1fr)); gap: 6px; }
</style>
