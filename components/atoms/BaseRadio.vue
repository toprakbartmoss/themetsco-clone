<script setup lang="ts">
withDefaults(defineProps<{ value: string; name?: string; disabled?: boolean; id?: string }>(), { name: undefined, disabled: false, id: undefined })
const model = defineModel<string>()
</script>

<template>
  <label class="radio" :class="{ 'radio--disabled': disabled }">
    <input :id="id" v-model="model" class="radio__input" type="radio" :name="name" :value="value" :disabled="disabled">
    <span class="radio__dot" aria-hidden="true" />
    <span v-if="$slots.default" class="radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.radio { display: inline-flex; align-items: flex-start; gap: 10px; cursor: pointer; font-size: var(--fs-sm); color: var(--c-text-muted); }
.radio--disabled { opacity: 0.5; cursor: not-allowed; }
.radio__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.radio__dot {
  flex: none; position: relative; width: 20px; height: 20px;
  background: var(--c-surface-2); border: 1px solid var(--c-border-strong); border-radius: 0;
  transition: border-color 0.15s var(--ease);
}
.radio__dot::after { content: ''; position: absolute; inset: 4px; background: var(--c-accent); transform: scale(0); transition: transform 0.15s var(--ease); }
.radio:hover .radio__dot { border-color: var(--c-accent); }
.radio__input:checked + .radio__dot { border-color: var(--c-accent); }
.radio__input:checked + .radio__dot::after { transform: scale(1); }
.radio__input:focus-visible + .radio__dot { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.radio__input:checked ~ .radio__label { color: var(--c-text); }
.radio__label { padding-top: 1px; line-height: 1.4; }
</style>
