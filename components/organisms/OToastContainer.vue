<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts" role="status" aria-live="polite">
    <TransitionGroup name="toast">
      <ToastItem v-for="t in ui.toasts" :key="t.id" :toast="t" @close="ui.dismissToast(t.id)" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toasts {
  position: fixed; z-index: var(--z-toast); left: 16px; right: 16px; top: calc(var(--header-h) + 8px);
  display: flex; flex-direction: column; gap: 8px; pointer-events: none;
}
.toasts > * { pointer-events: auto; }
.toast-enter-active, .toast-leave-active { transition: opacity 0.2s var(--ease), transform 0.2s var(--ease); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(-10px); }
@media (min-width: 768px) {
  .toasts { left: auto; width: 380px; top: calc(var(--header-h) + 16px); }
}
</style>
