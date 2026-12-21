<script setup lang="ts">
import type { ToastMessage } from '~/types'

const props = defineProps<{ toast: ToastMessage }>()
const emit = defineEmits<{ close: [] }>()
const icon = computed(() => (props.toast.kind === 'success' ? 'check' : props.toast.kind === 'error' ? 'alert' : 'shield'))
</script>

<template>
  <div class="toast" :class="`toast--${toast.kind}`" :role="toast.kind === 'error' ? 'alert' : 'status'">
    <BaseIcon :name="icon" :size="18" class="toast__icon" />
    <p class="toast__msg">{{ toast.message }}</p>
    <button type="button" class="toast__close" aria-label="Bildirimi kapat" @click="emit('close')"><BaseIcon name="close" :size="16" /></button>
  </div>
</template>

<style scoped>
.toast { display: flex; align-items: center; gap: 12px; min-width: 260px; max-width: 420px; padding: 12px 8px 12px 14px; background: var(--c-surface-2); border: 1px solid var(--c-border-strong); border-left-width: 4px; }
.toast--success { border-left-color: var(--c-accent); }
.toast--success .toast__icon { color: var(--c-accent); }
.toast--error { border-left-color: var(--c-danger); }
.toast--error .toast__icon { color: var(--c-danger); }
.toast--info { border-left-color: var(--c-text-muted); }
.toast__msg { flex: 1; font-size: var(--fs-sm); line-height: 1.4; }
.toast__close { display: grid; place-items: center; width: 32px; height: 32px; background: transparent; border: 0; border-radius: 0; color: var(--c-text-muted); }
.toast__close:hover { color: var(--c-text); }
</style>
