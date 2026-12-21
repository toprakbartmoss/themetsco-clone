<script setup lang="ts">
defineProps<{ title: string; image: string; to: string }>()
</script>

<template>
  <NuxtLink :to="to" class="tile">
    <BaseImage :src="image" :alt="title" ratio="4/5" class="tile__img" />
    <span class="tile__bar">
      <span class="tile__title">{{ title }}</span>
      <span class="tile__arrow" aria-hidden="true"><BaseIcon name="arrow-right" :size="16" /></span>
    </span>
  </NuxtLink>
</template>

<style scoped>
/* görselin alt kenarına oturan siyah başlık şeridi (hedef sitedeki .tile-caption) */
.tile { position: relative; display: block; background: var(--c-surface-3); border: 1px solid var(--c-border); transition: border-color 0.15s var(--ease); }
.tile:hover { border-color: var(--c-accent); }
.tile__img { transition: transform 0.4s var(--ease); }
.tile:hover .tile__img { transform: scale(1.02); }
.tile__bar {
  position: absolute; left: 0; right: 0; bottom: 0;
  display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 12px;
  background: var(--c-bg); border-top: 1px solid var(--c-border);
}
.tile__title { font-size: var(--fs-md); font-weight: 700; text-transform: uppercase; line-height: 1.2; }
.tile__arrow {
  display: grid; place-items: center; width: 28px; height: 28px; flex-shrink: 0;
  border: 1px solid var(--c-border-strong); transition: background-color 0.15s var(--ease), color 0.15s var(--ease);
}
.tile:hover .tile__arrow { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
@media (min-width: 1200px) {
  .tile__title { font-size: 1.375rem; }
}
</style>
