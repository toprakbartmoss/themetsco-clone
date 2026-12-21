<script setup lang="ts">
withDefaults(defineProps<{ label: string; selected?: boolean; disabled?: boolean }>(), { selected: false, disabled: false })
</script>

<template>
  <button
    type="button"
    class="chip"
    :class="{ 'chip--selected': selected, 'chip--disabled': disabled }"
    :disabled="disabled"
    :aria-pressed="selected"
    :aria-label="disabled ? `${label} beden, stokta yok` : `${label} beden`"
  >
    {{ label }}
  </button>
</template>

<style scoped>
.chip {
  position: relative; min-width: 48px; min-height: 44px; padding: 0 12px;
  background: var(--c-surface-2); color: var(--c-text); border: 1px solid var(--c-border); border-radius: 0;
  font-size: var(--fs-sm); font-weight: 600; letter-spacing: var(--ls-caps); text-transform: uppercase;
  transition: border-color 0.15s var(--ease), background-color 0.15s var(--ease), color 0.15s var(--ease);
}
.chip:hover:not(:disabled) { border-color: var(--c-accent); }
.chip--selected { background: var(--c-accent); color: var(--c-on-accent); border-color: var(--c-accent); }
.chip--disabled { color: var(--c-text-dim); cursor: not-allowed; overflow: hidden; }
.chip--disabled::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(to top right, transparent calc(50% - 0.5px), var(--c-border-strong) calc(50% - 0.5px), var(--c-border-strong) calc(50% + 0.5px), transparent calc(50% + 0.5px));
}
</style>
