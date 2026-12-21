<script setup lang="ts">
import type { ProductColor } from '~/types'

defineProps<{ colors: ProductColor[]; label?: string }>()
const model = defineModel<string | null>({ default: null })
const uid = useId()
</script>

<template>
  <div class="sel">
    <p :id="`colors-${uid}`" class="sel__label">
      <SectionMarker />{{ label ?? 'RENK' }}<span v-if="model" class="sel__name">{{ model }}</span>
    </p>
    <div class="sel__list" role="group" :aria-labelledby="`colors-${uid}`">
      <ColorSwatch v-for="c in colors" :key="c.name" :hex="c.hex" :name="c.name" :selected="model === c.name" @click="model = c.name" />
    </div>
  </div>
</template>

<style scoped>
.sel { display: flex; flex-direction: column; gap: 10px; }
.sel__label { display: flex; align-items: center; gap: 8px; font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps); text-transform: uppercase; }
.sel__name { margin-left: 4px; font-weight: 500; color: var(--c-text-muted); }
.sel__list { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
