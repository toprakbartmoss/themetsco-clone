<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string; defaultOpen?: boolean }>(), { defaultOpen: false })
const open = ref(props.defaultOpen)
const uid = useId()
</script>

<template>
  <section class="fg">
    <h3 class="fg__head">
      <button type="button" class="fg__btn" :aria-expanded="open" :aria-controls="`fg-${uid}`" @click="open = !open">
        <span>{{ title }}</span>
        <BaseIcon name="chevron-down" :size="16" class="fg__chev" :class="{ 'fg__chev--open': open }" />
      </button>
    </h3>
    <div v-show="open" :id="`fg-${uid}`" class="fg__body"><slot /></div>
  </section>
</template>

<style scoped>
.fg { border-bottom: 1px solid var(--c-border); }
.fg__btn { display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 48px; padding: 0 4px; background: transparent; border: 0; border-radius: 0; color: var(--c-text); font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.fg__btn:hover { color: var(--c-accent); }
.fg__chev { transition: transform 0.2s var(--ease); }
.fg__chev--open { transform: rotate(180deg); }
.fg__body { display: flex; flex-direction: column; gap: 10px; padding: 4px 4px 16px; }
</style>
