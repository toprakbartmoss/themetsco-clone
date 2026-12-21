<script setup lang="ts">
withDefaults(defineProps<{ title: string; linkTo?: string; linkLabel?: string; showArrows?: boolean; tag?: 'h1' | 'h2' | 'h3' }>(), {
  linkTo: undefined, linkLabel: 'TÜMÜNÜ GÖR', showArrows: false, tag: 'h2',
})
const emit = defineEmits<{ prev: []; next: [] }>()
</script>

<template>
  <header class="sh">
    <component :is="tag" class="sh__title"><SectionMarker class="sh__marker" />{{ title }}</component>
    <div class="sh__side">
      <NuxtLink v-if="linkTo" :to="linkTo" class="sh__link">{{ linkLabel }}<BaseIcon name="arrow-right" :size="14" /></NuxtLink>
      <div v-if="showArrows" class="sh__arrows">
        <button type="button" class="sh__arrow" aria-label="Önceki" @click="emit('prev')"><BaseIcon name="chevron-left" :size="18" /></button>
        <button type="button" class="sh__arrow" aria-label="Sonraki" @click="emit('next')"><BaseIcon name="chevron-right" :size="18" /></button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.sh { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.sh__title { display: flex; align-items: center; gap: 12px; font-size: 1.375rem; font-weight: 700; text-transform: uppercase; }
.sh__marker { width: 8px; height: 8px; }
.sh__side { display: flex; align-items: center; gap: 16px; }
.sh__link { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-sm); font-weight: 600; letter-spacing: var(--ls-caps); color: var(--c-text-muted); }
.sh__link:hover { color: var(--c-accent); }
.sh__arrows { display: flex; gap: 6px; }
.sh__arrow { display: grid; place-items: center; width: 36px; height: 36px; background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 0; color: var(--c-text); }
.sh__arrow:hover { border-color: var(--c-accent); color: var(--c-accent); }
@media (min-width: 768px) {
  .sh__title { font-size: var(--fs-2xl); }
  .sh__marker { width: 12px; height: 12px; }
}
</style>
