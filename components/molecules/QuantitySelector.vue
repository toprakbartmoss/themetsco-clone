<script setup lang="ts">
const props = withDefaults(defineProps<{ min?: number; max?: number }>(), { min: 1, max: 99 })
const model = defineModel<number>({ default: 1 })

function step(delta: number) {
  model.value = Math.min(props.max, Math.max(props.min, model.value + delta))
}
</script>

<template>
  <div class="qty" role="group" aria-label="Adet">
    <button type="button" class="qty__btn" aria-label="Adedi azalt" :disabled="model <= min" @click="step(-1)">
      <BaseIcon name="minus" :size="16" />
    </button>
    <span class="qty__value" aria-live="polite">{{ model }}</span>
    <button type="button" class="qty__btn" aria-label="Adedi artır" :disabled="model >= max" @click="step(1)">
      <BaseIcon name="plus" :size="16" />
    </button>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; align-items: stretch; border: 1px solid var(--c-border); background: var(--c-surface-2); }
.qty__btn { display: grid; place-items: center; width: 40px; min-height: 40px; background: transparent; border: 0; border-radius: 0; color: var(--c-text); }
.qty__btn:hover:not(:disabled) { color: var(--c-accent); }
.qty__btn:disabled { color: var(--c-text-dim); cursor: not-allowed; }
.qty__value { display: grid; place-items: center; min-width: 40px; font-weight: 600; font-variant-numeric: tabular-nums; border-inline: 1px solid var(--c-border); }
</style>
