<script setup lang="ts">
withDefaults(defineProps<{ to?: string }>(), { to: undefined })
</script>

<template>
  <NuxtLink v-if="to" :to="to" class="tag tag--link"><slot /></NuxtLink>
  <span v-else class="tag"><slot /></span>
</template>

<style scoped>
.tag {
  display: inline-flex; align-items: center; min-height: 22px; padding: 0 8px;
  font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps);
  color: var(--c-text-muted); background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 0; white-space: nowrap;
  transition: color 0.15s var(--ease), border-color 0.15s var(--ease);
}
.tag--link:hover { color: var(--c-accent); border-color: var(--c-accent); }
</style>
