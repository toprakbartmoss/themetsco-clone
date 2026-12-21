<script setup lang="ts">
withDefaults(defineProps<{ src: string; alt: string; ratio?: string; lazy?: boolean }>(), { ratio: undefined, lazy: true })
</script>

<template>
  <span class="image" :style="ratio ? { aspectRatio: ratio } : undefined">
    <img class="image__img" :src="src" :alt="alt" :loading="lazy ? 'lazy' : 'eager'" decoding="async">
  </span>
</template>

<style scoped>
.image { display: block; position: relative; width: 100%; overflow: hidden; background: var(--c-surface-2); }
.image__img { width: 100%; height: 100%; object-fit: cover; }
</style>
