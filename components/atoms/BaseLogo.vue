<script setup lang="ts">
withDefaults(defineProps<{ to?: string }>(), { to: '/' })
</script>

<template>
  <NuxtLink :to="to" class="logo" aria-label="THEMETSCO ana sayfa">
    <svg class="logo__mark" width="1.1em" height="1.1em" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21 12 3l9 18z" fill="currentColor" /></svg>
    <span class="logo__text">THEMETSCO</span>
  </NuxtLink>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 0.45em; color: var(--c-text); font-size: var(--fs-lg); }
.logo__mark { color: var(--c-accent); }
.logo__text { font-size: 1em; font-weight: 700; font-style: italic; letter-spacing: 0.12em; transform: skewX(-6deg); }
.logo:hover .logo__text { color: var(--c-accent); }
@media (min-width: 1200px) { .logo { font-size: 1.625rem; } }
</style>
