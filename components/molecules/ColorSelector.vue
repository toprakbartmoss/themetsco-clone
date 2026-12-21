<script setup lang="ts">
import type { ProductColor } from '~/types'

defineProps<{ colors: ProductColor[]; label?: string }>()
const model = defineModel<string | null>({ default: null })
const uid = useId()
</script>

<template>
  <div class="sel">
    <p :id="`colors-${uid}`" class="sel__label">
      <SectionMarker />{{ label ?? 'RENK' }}
    </p>
    <div class="sel__list" role="group" :aria-labelledby="`colors-${uid}`">
      <!-- hedef sitede renkler yazılı kutu olarak seçilir; küçük renk karesi ipucu olarak kalır -->
      <button
        v-for="c in colors"
        :key="c.name"
        type="button"
        class="sel__chip"
        :class="{ 'is-on': model === c.name }"
        :aria-pressed="model === c.name"
        @click="model = c.name"
      >
        <span class="sel__dot" :style="{ backgroundColor: c.hex }" aria-hidden="true" />{{ c.name.toLocaleUpperCase('tr') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.sel { display: flex; flex-direction: column; gap: 10px; }
.sel__label { display: flex; align-items: center; gap: 8px; font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps); text-transform: uppercase; }
.sel__list { display: flex; flex-wrap: wrap; gap: 6px; }
.sel__chip {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 96px; min-height: 44px; padding: 0 14px;
  background: transparent; border: 1px solid var(--c-border); color: var(--c-text);
  font-size: var(--fs-sm); font-weight: 600; letter-spacing: var(--ls-caps);
}
.sel__chip:hover { border-color: var(--c-accent); }
.sel__chip.is-on { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.sel__dot { width: 12px; height: 12px; border: 1px solid var(--c-border-strong); }
</style>
