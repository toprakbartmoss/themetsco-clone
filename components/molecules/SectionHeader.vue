<script setup lang="ts">
withDefaults(defineProps<{ title: string; linkTo?: string; linkLabel?: string; showArrows?: boolean; tag?: 'h1' | 'h2' | 'h3' }>(), {
  linkTo: undefined, linkLabel: 'TÜMÜNÜ GÖR', showArrows: false, tag: 'h2',
})
const emit = defineEmits<{ prev: []; next: [] }>()
</script>

<template>
  <header class="sh">
    <component :is="tag" class="sh__title"><SectionMarker class="sh__marker" />{{ title }}</component>
    <NuxtLink v-if="linkTo" :to="linkTo" class="sh__link">
      {{ linkLabel }}<span class="sh__link-icon" aria-hidden="true"><BaseIcon name="arrow-right" :size="16" /></span>
    </NuxtLink>
    <div v-if="showArrows" class="sh__arrows">
      <button type="button" class="sh__arrow" aria-label="Önceki" @click="emit('prev')"><BaseIcon name="chevron-left" :size="18" /></button>
      <button type="button" class="sh__arrow" aria-label="Sonraki" @click="emit('next')"><BaseIcon name="chevron-right" :size="18" /></button>
    </div>
  </header>
</template>

<style scoped>
/* hedef sitede başlık, kenarlıklı koyu bir kutu; "Tümünü gör" yanında bir kart sütunu genişliğinde ayrı kutu */
.sh { display: flex; align-items: stretch; gap: var(--gap); }
.sh__title {
  display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; min-height: 52px; padding: 8px 14px;
  background: var(--c-surface-1); border: 1px solid var(--c-border);
  font-size: 1.25rem; font-weight: 700; text-transform: uppercase; line-height: 1.1;
}
.sh__marker { width: 8px; height: 8px; flex-shrink: 0; }
.sh__link {
  display: inline-flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 14px;
  background: var(--c-surface-1); border: 1px solid var(--c-border);
  font-size: var(--fs-sm); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-accent); white-space: nowrap;
}
.sh__link-icon { display: grid; place-items: center; width: 28px; height: 28px; border: 1px solid currentColor; transition: transform 0.15s var(--ease); }
.sh__link:hover { border-color: var(--c-accent); }
.sh__link:hover .sh__link-icon { transform: translateX(3px); }
.sh__arrows { display: flex; gap: var(--gap); }
.sh__arrow { display: grid; place-items: center; width: 52px; background: var(--c-surface-1); border: 1px solid var(--c-border); border-radius: 0; color: var(--c-text); }
.sh__arrow:hover { border-color: var(--c-accent); color: var(--c-accent); }
@media (min-width: 768px) {
  .sh__title { min-height: 64px; padding: 10px 16px; font-size: var(--fs-section); }
  .sh__marker { width: 12px; height: 12px; }
}
@media (min-width: 1200px) {
  .sh__link { width: calc((100% - 3 * var(--gap)) / 4); flex-shrink: 0; padding: 0 20px; }
}
</style>
