<script setup lang="ts">
withDefaults(defineProps<{ hex: string; name: string; selected?: boolean }>(), { selected: false })
</script>

<template>
  <button type="button" class="swatch" :class="{ 'swatch--selected': selected }" :aria-label="name" :aria-pressed="selected" :title="name">
    <span class="swatch__color" :style="{ backgroundColor: hex }" />
  </button>
</template>

<style scoped>
.swatch { display: grid; place-items: center; width: 40px; height: 40px; padding: 0; background: transparent; border: 1px solid var(--c-border); border-radius: 0; transition: border-color 0.15s var(--ease); }
.swatch:hover { border-color: var(--c-border-strong); }
.swatch--selected { border-color: var(--c-accent); }
.swatch__color { width: 24px; height: 24px; border: 1px solid var(--c-border-strong); border-radius: 0; }
</style>
