<script setup lang="ts">
export interface SelectOption { value: string; label: string }

withDefaults(defineProps<{
  options: SelectOption[]
  placeholder?: string
  invalid?: boolean
  disabled?: boolean
  id?: string
  name?: string
}>(), { placeholder: undefined, invalid: false, disabled: false, id: undefined, name: undefined })

const model = defineModel<string>({ default: '' })

// aria-label, aria-describedby gibi öznitelikler <select>'e; class/style dış kapsayıcıya
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
const controlAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
})
</script>

<template>
  <span class="select" :class="{ 'select--invalid': invalid }" v-bind="rootAttrs">
    <select :id="id" v-bind="controlAttrs" v-model="model" class="select__control" :name="name" :disabled="disabled" :aria-invalid="invalid || undefined">
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <svg class="select__caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  </span>
</template>

<style scoped>
.select { position: relative; display: block; }
.select__control {
  width: 100%; min-height: 44px; padding: 0 40px 0 14px; appearance: none;
  background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 0;
  color: var(--c-text); font-size: var(--fs-md); cursor: pointer;
  transition: border-color 0.15s var(--ease);
}
.select__control:hover:not(:disabled) { border-color: var(--c-border-strong); }
.select__control:focus-visible { outline: none; border-color: var(--c-accent); }
.select__control:disabled { opacity: 0.5; cursor: not-allowed; }
.select--invalid .select__control { border-color: var(--c-danger); }
.select__caret { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); pointer-events: none; color: var(--c-text-muted); }
</style>
