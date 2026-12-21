<script setup lang="ts">
defineProps<{ title: string; image: string; to: string }>()
</script>

<template>
  <NuxtLink :to="to" class="tile">
    <BaseImage :src="image" :alt="title" ratio="4/5" class="tile__img" />
    <span class="tile__bar">
      <span class="tile__title">{{ title }}</span>
      <BaseIcon name="arrow-right" :size="18" class="tile__arrow" />
    </span>
  </NuxtLink>
</template>

<style scoped>
.tile { display: flex; flex-direction: column; background: var(--c-surface-1); border: 1px solid var(--c-border); transition: border-color 0.15s var(--ease); }
.tile:hover { border-color: var(--c-accent); }
.tile__img { transition: opacity 0.2s var(--ease); }
.tile:hover .tile__img { opacity: 0.85; }
.tile__bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; padding: 0 14px; border-top: 1px solid var(--c-border); }
.tile__title { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.tile__arrow { transition: transform 0.15s var(--ease), color 0.15s var(--ease); }
.tile:hover .tile__arrow { transform: translateX(4px); color: var(--c-accent); }
</style>
