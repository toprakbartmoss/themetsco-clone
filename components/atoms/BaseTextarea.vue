<script setup lang="ts">
withDefaults(defineProps<{
  placeholder?: string
  invalid?: boolean
  disabled?: boolean
  rows?: number
  id?: string
  name?: string
}>(), { placeholder: undefined, invalid: false, disabled: false, rows: 4, id: undefined, name: undefined })

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ blur: [event: FocusEvent] }>()
</script>

<template>
  <textarea
    :id="id"
    v-model="model"
    class="textarea"
    :class="{ 'textarea--invalid': invalid }"
    :name="name"
    :rows="rows"
    :placeholder="placeholder"
    :disabled="disabled"
    :aria-invalid="invalid || undefined"
    @blur="emit('blur', $event)"
  />
</template>

<style scoped>
.textarea {
  width: 100%; padding: 12px 14px; resize: vertical;
  background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 0;
  color: var(--c-text); font-size: var(--fs-md); line-height: 1.5;
  transition: border-color 0.15s var(--ease);
}
.textarea::placeholder { color: var(--c-text-dim); }
.textarea:hover:not(:disabled) { border-color: var(--c-border-strong); }
.textarea:focus-visible { outline: none; border-color: var(--c-accent); }
.textarea--invalid { border-color: var(--c-danger); }
.textarea:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
