<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'new' | 'discount' | 'neutral' | 'accent' }>(), { variant: 'neutral' })
</script>

<template>
  <span class="badge" :class="`badge--${variant}`"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-flex; align-items: center; min-height: 22px; padding: 0 8px;
  font-size: var(--fs-xs); font-weight: 700; line-height: 1; text-transform: uppercase; letter-spacing: var(--ls-caps);
  border: 1px solid transparent; border-radius: 0; white-space: nowrap;
}
.badge--new { color: var(--c-accent); border-color: var(--c-accent); background: var(--c-surface-3); }
.badge--discount { color: var(--c-text); background: var(--c-bg); border-color: var(--c-border-strong); }
.badge--neutral { color: var(--c-text-muted); background: var(--c-surface-2); border-color: var(--c-border); }
.badge--accent { color: var(--c-on-accent); background: var(--c-accent); }
</style>
