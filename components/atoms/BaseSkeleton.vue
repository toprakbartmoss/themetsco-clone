<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'block' | 'text' | 'circle'; width?: string; height?: string }>(), { variant: 'block', width: '100%', height: undefined })
</script>

<template>
  <span
    class="skeleton"
    :class="`skeleton--${variant}`"
    :style="{ width, height: height ?? (variant === 'text' ? '1em' : variant === 'circle' ? width : '100%') }"
    aria-hidden="true"
  />
</template>

<style scoped>
.skeleton {
  display: block; border-radius: 0;
  background: linear-gradient(90deg, var(--c-surface-2) 25%, rgb(255 255 255 / 8%) 50%, var(--c-surface-2) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}
.skeleton--circle { border-radius: 50%; }
@keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
</style>
