<script setup lang="ts">
const props = withDefaults(defineProps<{
  label: string
  error?: string
  hint?: string
  required?: boolean
  id?: string
}>(), { error: undefined, hint: undefined, required: false, id: undefined })

const uid = useId()
const fieldId = computed(() => props.id ?? `field-${uid}`)
const messageId = computed(() => `${fieldId.value}-msg`)
const describedby = computed(() => (props.error || props.hint ? messageId.value : undefined))
</script>

<template>
  <div class="field">
    <label class="field__label" :for="fieldId">
      {{ label }}<span v-if="required" class="field__req" aria-hidden="true"> *</span>
    </label>
    <slot :id="fieldId" :invalid="!!error" :describedby="describedby" />
    <p v-if="error" :id="messageId" class="field__msg field__msg--error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="messageId" class="field__msg">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }
.field__label { font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-muted); }
.field__req { color: var(--c-accent); }
.field__msg { font-size: var(--fs-sm); color: var(--c-text-dim); }
.field__msg--error { color: var(--c-danger); }
</style>
