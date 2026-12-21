<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string; defaultOpen?: boolean }>(), { defaultOpen: false })
const open = ref(props.defaultOpen)
const uid = useId()
</script>

<template>
  <div class="acc">
    <h3 class="acc__head">
      <button :id="`acc-btn-${uid}`" type="button" class="acc__btn" :aria-expanded="open" :aria-controls="`acc-panel-${uid}`" @click="open = !open">
        <span>{{ title }}</span>
        <BaseIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="18" />
      </button>
    </h3>
    <div v-show="open" :id="`acc-panel-${uid}`" class="acc__panel" role="region" :aria-labelledby="`acc-btn-${uid}`"><slot /></div>
  </div>
</template>

<style scoped>
.acc { background: var(--c-surface-1); border: 1px solid var(--c-border); }
.acc__btn { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 52px; padding: 0 16px; background: transparent; border: 0; border-radius: 0; color: var(--c-text); font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); text-align: left; }
.acc__btn:hover { color: var(--c-accent); }
.acc__panel { padding: 0 16px 16px; color: var(--c-text-muted); font-size: var(--fs-sm); line-height: 1.7; }
</style>
