<script setup lang="ts">
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav class="crumbs" aria-label="Sayfa yolu">
    <ol class="crumbs__list">
      <li v-for="(item, i) in items" :key="`${i}-${item.label}`" class="crumbs__item">
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to" class="crumbs__link">{{ item.label }}</NuxtLink>
        <span v-else class="crumbs__current" :aria-current="i === items.length - 1 ? 'page' : undefined">{{ item.label }}</span>
        <BaseIcon v-if="i < items.length - 1" name="chevron-right" :size="12" class="crumbs__sep" />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.crumbs__list { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.crumbs__item { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.crumbs__link { color: var(--c-text-muted); }
.crumbs__link:hover { color: var(--c-accent); }
.crumbs__current { color: var(--c-text); }
.crumbs__sep { color: var(--c-text-dim); }
</style>
