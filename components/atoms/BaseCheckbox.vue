<script setup lang="ts">
withDefaults(defineProps<{ disabled?: boolean; invalid?: boolean; id?: string; name?: string }>(), { disabled: false, invalid: false, id: undefined, name: undefined })
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="check" :class="{ 'check--disabled': disabled }">
    <input :id="id" v-model="model" class="check__input" type="checkbox" :name="name" :disabled="disabled" :aria-invalid="invalid || undefined">
    <span class="check__box" :class="{ 'check__box--invalid': invalid }" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
    <span v-if="$slots.default" class="check__label"><slot /></span>
  </label>
</template>

<style scoped>
.check { display: inline-flex; align-items: flex-start; gap: 10px; cursor: pointer; font-size: var(--fs-sm); color: var(--c-text-muted); }
.check--disabled { opacity: 0.5; cursor: not-allowed; }
.check__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.check__box {
  flex: none; display: grid; place-items: center; width: 20px; height: 20px;
  background: var(--c-surface-2); border: 1px solid var(--c-border-strong); border-radius: 0; color: transparent;
  transition: background-color 0.15s var(--ease), border-color 0.15s var(--ease);
}
.check__box--invalid { border-color: var(--c-danger); }
.check:hover .check__box { border-color: var(--c-accent); }
.check__input:checked + .check__box { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.check__input:focus-visible + .check__box { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.check__label { padding-top: 1px; line-height: 1.4; }
</style>
