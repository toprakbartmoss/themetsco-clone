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
.bar { display: flex; align-items: center; gap: var(--gap); min-height: var(--bar-h); padding: 8px; background: var(--c-surface-1); }
.bar__back {
  display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0;
  background: var(--c-surface-1); border: 1px solid var(--c-border); border-radius: 0; color: var(--c-text);
}
.bar__back:hover { color: var(--c-accent); border-color: var(--c-accent); }
.bar__title {
  flex: 1; min-width: 0; padding: 0 4px; font-size: var(--fs-lg); font-weight: 700; text-transform: uppercase; line-height: 1.2;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.bar__count { color: var(--c-text-muted); font-weight: 600; }
.bar__actions { display: flex; align-items: center; gap: var(--gap); }
/* sayfalar aksiyon slotunda 36px kutu butonlar kullanır */
.bar__actions :deep(button), .bar__actions :deep(a) { width: 36px; height: 36px; }
@media (min-width: 768px) { .bar__title { font-size: var(--fs-page-title); } }
</style>
