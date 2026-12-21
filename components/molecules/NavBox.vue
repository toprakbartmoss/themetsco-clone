<script setup lang="ts">
const props = withDefaults(defineProps<{ label: string; to?: string; active?: boolean }>(), { to: undefined, active: false })
const emit = defineEmits<{ click: [event: MouseEvent] }>()
const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    class="nav"
    :class="{ 'nav--active': active }"
    :to="to"
    :type="to ? undefined : 'button'"
    :aria-current="to && active ? 'page' : undefined"
    :aria-expanded="!to && props.active ? true : undefined"
    @click="emit('click', $event)"
  >
    {{ label }}<slot />
  </component>
</template>

<style scoped>
.nav { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 12px; background: var(--c-surface-1); border: 1px solid var(--c-border); border-radius: 0; color: var(--c-text); font-size: var(--fs-xs); font-weight: 500; text-transform: uppercase; letter-spacing: var(--ls-caps); white-space: nowrap; transition: border-color 0.15s var(--ease), color 0.15s var(--ease); }
.nav:hover { border-color: var(--c-accent); color: var(--c-accent); }
.nav--active { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.nav--active:hover { color: var(--c-on-accent); background: var(--c-accent-hover); }
</style>
