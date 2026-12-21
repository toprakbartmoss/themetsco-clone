<script setup lang="ts">
import type { IconName } from '~/components/atoms/BaseIcon.vue'

withDefaults(defineProps<{ icon?: IconName; title: string; description?: string }>(), { icon: 'package', description: undefined })
</script>

<template>
  <div class="empty panel">
    <BaseIcon :name="icon" :size="40" class="empty__icon" />
    <h2 class="empty__title">{{ title }}</h2>
    <p v-if="description" class="empty__desc">{{ description }}</p>
    <div v-if="$slots.default" class="empty__actions"><slot /></div>
  </div>
</template>

<style scoped>
.empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 48px 24px; text-align: center; }
.empty__icon { color: var(--c-accent); }
.empty__title { font-size: var(--fs-lg); text-transform: uppercase; letter-spacing: var(--ls-caps); }
.empty__desc { max-width: 420px; font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.empty__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 8px; }
</style>
