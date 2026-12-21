<script setup lang="ts">
defineProps<{ steps: { key: string; label: string }[]; current: string; completed?: string[] }>()
const emit = defineEmits<{ go: [key: string] }>()
</script>

<template>
  <nav aria-label="Ödeme adımları">
    <ol class="steps">
      <li v-for="(s, i) in steps" :key="s.key" class="step" :class="{ 'step--current': s.key === current, 'step--done': completed?.includes(s.key) }">
        <button v-if="completed?.includes(s.key) && s.key !== current" type="button" class="step__btn" :aria-label="`${s.label} adımına dön`" @click="emit('go', s.key)">
          <span class="step__num"><BaseIcon name="check" :size="12" /></span><span class="step__label">{{ s.label }}</span>
        </button>
        <span v-else class="step__btn step__btn--static" :aria-current="s.key === current ? 'step' : undefined">
          <span class="step__num">{{ i + 1 }}</span><span class="step__label">{{ s.label }}</span>
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.steps { display: flex; gap: 8px; }
.step { flex: 1; min-width: 0; border-top: 2px solid var(--c-border); }
.step--done { border-top-color: var(--c-accent); }
.step--current { border-top-color: var(--c-text); }
.step__btn { display: flex; align-items: center; gap: 8px; width: 100%; padding: 10px 0 0; background: transparent; border: 0; border-radius: 0; color: var(--c-text-dim); font-size: var(--fs-xs); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); text-align: left; }
.step--done .step__btn { color: var(--c-accent); }
.step--current .step__btn { color: var(--c-text); }
.step__btn:not(.step__btn--static):hover { color: var(--c-accent-hover); }
.step__btn--static { cursor: default; }
.step__num { display: grid; place-items: center; flex: none; width: 20px; height: 20px; border: 1px solid currentcolor; }
.step__label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 767px) {
  .step:not(.step--current) .step__label { display: none; }
  .step--current { flex: 3; }
}
</style>
