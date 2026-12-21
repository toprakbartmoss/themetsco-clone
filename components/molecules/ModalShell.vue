<script setup lang="ts">
withDefaults(defineProps<{ title?: string; size?: 'sm' | 'md' | 'lg' }>(), { title: undefined, size: 'md' })

const open = defineModel<boolean>({ default: false })
const uid = useId()
const panel = ref<HTMLElement | null>(null)
let previous: HTMLElement | null = null
let prevOverflow = ''

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function close() {
  open.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.stopPropagation()
    close()
    return
  }
  if (e.key !== 'Tab' || !panel.value) return
  const items = Array.from(panel.value.querySelectorAll<HTMLElement>(FOCUSABLE))
  if (!items.length) {
    e.preventDefault()
    return
  }
  const first = items[0]!
  const last = items[items.length - 1]!
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  }
  else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

watch(open, async (isOpen) => {
  if (!import.meta.client) return
  if (isOpen) {
    previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    await nextTick()
    const target = panel.value?.querySelector<HTMLElement>('[data-autofocus]') ?? panel.value?.querySelector<HTMLElement>(FOCUSABLE) ?? panel.value
    target?.focus()
  }
  else {
    document.body.style.overflow = prevOverflow
    previous?.focus()
    previous = null
  }
})

onBeforeUnmount(() => {
  if (open.value && import.meta.client) document.body.style.overflow = prevOverflow
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="overlay" @click.self="close" @keydown="onKeydown">
        <div
          ref="panel"
          class="modal"
          :class="`modal--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? `modal-title-${uid}` : undefined"
          tabindex="-1"
        >
          <header class="modal__head">
            <h2 v-if="title" :id="`modal-title-${uid}`" class="modal__title">{{ title }}</h2>
            <button type="button" class="modal__close" aria-label="Kapat" @click="close"><BaseIcon name="close" :size="20" /></button>
          </header>
          <div class="modal__body"><slot /></div>
          <footer v-if="$slots.footer" class="modal__foot"><slot name="footer" /></footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: var(--z-modal); display: grid; place-items: center; padding: var(--gutter); background: var(--c-overlay); }
.modal { display: flex; flex-direction: column; width: 100%; max-height: calc(100dvh - 2 * var(--gutter)); background: var(--c-surface-1); border: 1px solid var(--c-border-strong); outline: none; }
.modal--sm { max-width: 400px; }
.modal--md { max-width: 560px; }
.modal--lg { max-width: 860px; }
.modal__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 8px 8px 20px; border-bottom: 1px solid var(--c-border); }
.modal__title { font-size: var(--fs-md); text-transform: uppercase; letter-spacing: var(--ls-caps); }
.modal__close { margin-left: auto; display: grid; place-items: center; width: 40px; height: 40px; background: transparent; border: 0; border-radius: 0; color: var(--c-text); }
.modal__close:hover { color: var(--c-accent); }
.modal__body { flex: 1; overflow-y: auto; padding: 20px; }
.modal__foot { display: flex; justify-content: flex-end; gap: 10px; padding: 14px 20px; border-top: 1px solid var(--c-border); }

.modal-enter-active, .modal-leave-active { transition: opacity 0.2s var(--ease); }
.modal-enter-active .modal, .modal-leave-active .modal { transition: transform 0.2s var(--ease); }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from .modal, .modal-leave-to .modal { transform: translateY(16px); }
@media (prefers-reduced-motion: reduce) {
  .modal-enter-active, .modal-leave-active, .modal-enter-active .modal, .modal-leave-active .modal { transition: none; }
}
</style>
