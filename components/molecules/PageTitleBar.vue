<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string; count?: number; backTo?: string; showBack?: boolean }>(), { count: undefined, backTo: undefined, showBack: false })
const emit = defineEmits<{ back: [] }>()
const hasBack = computed(() => !!props.backTo || props.showBack)
</script>

<template>
  <div class="bar panel">
    <NuxtLink v-if="backTo" :to="backTo" class="bar__back" aria-label="Geri"><BaseIcon name="chevron-left" :size="20" /></NuxtLink>
    <button v-else-if="hasBack" type="button" class="bar__back" aria-label="Geri" @click="emit('back')"><BaseIcon name="chevron-left" :size="20" /></button>
    <h1 class="bar__title">{{ title }}<span v-if="count !== undefined" class="bar__count"> ({{ count }})</span></h1>
    <div v-if="$slots.actions" class="bar__actions"><slot name="actions" /></div>
  </div>
</template>

<style scoped>
.bar { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 8px 0 16px; background: var(--c-surface-3); }
.bar__back { display: grid; place-items: center; width: 40px; height: 40px; margin-left: -12px; background: transparent; border: 0; border-radius: 0; color: var(--c-text); }
.bar__back:hover { color: var(--c-accent); }
.bar__title { flex: 1; min-width: 0; font-size: var(--fs-md); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bar__count { color: var(--c-text-muted); font-weight: 500; }
.bar__actions { display: flex; align-items: center; gap: 4px; }
</style>
