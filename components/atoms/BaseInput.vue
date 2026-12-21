<script setup lang="ts">
withDefaults(defineProps<{
  type?: string
  placeholder?: string
  invalid?: boolean
  disabled?: boolean
  autocomplete?: string
  id?: string
  name?: string
}>(), { type: 'text', placeholder: undefined, invalid: false, disabled: false, autocomplete: undefined, id: undefined, name: undefined })

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ blur: [event: FocusEvent] }>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    class="input"
    :class="{ 'input--invalid': invalid }"
    :type="type"
    :name="name"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    :aria-invalid="invalid || undefined"
    @blur="emit('blur', $event)"
  >
</template>

<style scoped>
.input {
  width: 100%; min-height: 44px; padding: 0 14px;
  background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 0;
  color: var(--c-text); font-size: var(--fs-md);
  transition: border-color 0.15s var(--ease);
}
.input::placeholder { color: var(--c-text-dim); }
.input:hover:not(:disabled) { border-color: var(--c-border-strong); }
.input:focus-visible { outline: none; border-color: var(--c-accent); }
.input--invalid { border-color: var(--c-danger); }
.input:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
