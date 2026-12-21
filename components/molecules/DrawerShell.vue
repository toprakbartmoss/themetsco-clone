<script setup lang="ts">
const props = withDefaults(defineProps<{ title?: string; side?: 'right' | 'left' | 'bottom'; width?: string }>(), { title: undefined, side: 'right', width: '420px' })

const open = defineModel<boolean>({ default: false })
const uid = useId()
const panel = ref<HTMLElement | null>(null)
let previous: HTMLElement | null = null
let prevOverflow = ''
const panelStyle = computed(() => (props.side === 'bottom' ? undefined : { width: `min(100vw, ${props.width})` }))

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
    <Transition :name="`drawer-${side}`">
      <div v-if="open" class="overlay" :class="`overlay--${side}`" @click.self="close" @keydown="onKeydown">
        <aside
          ref="panel"
          class="drawer"
          :class="`drawer--${side}`"
          :style="panelStyle"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? `drawer-title-${uid}` : undefined"
          :aria-label="title ? undefined : 'Panel'"
          tabindex="-1"
        >
          <header class="drawer__head">
            <h2 v-if="title" :id="`drawer-title-${uid}`" class="drawer__title">{{ title }}</h2>
            <button type="button" class="drawer__close" aria-label="Kapat" @click="close"><BaseIcon name="close" :size="20" /></button>
          </header>
          <div class="drawer__body"><slot /></div>
          <footer v-if="$slots.footer" class="drawer__foot"><slot name="footer" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: var(--z-drawer); display: flex; background: var(--c-overlay); }
.overlay--right { justify-content: flex-end; }
.overlay--left { justify-content: flex-start; }
.overlay--bottom { align-items: flex-end; }
.drawer { display: flex; flex-direction: column; background: var(--c-surface-1); border: 0 solid var(--c-border-strong); outline: none; }
.drawer--right { height: 100%; border-left-width: 1px; }
.drawer--left { height: 100%; border-right-width: 1px; }
.drawer--bottom { width: 100%; max-height: 85dvh; border-top-width: 1px; }
.drawer__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 8px 8px 20px; border-bottom: 1px solid var(--c-border); }
.drawer__title { font-size: var(--fs-md); text-transform: uppercase; letter-spacing: var(--ls-caps); }
.drawer__close { margin-left: auto; display: grid; place-items: center; width: 40px; height: 40px; background: transparent; border: 0; border-radius: 0; color: var(--c-text); }
.drawer__close:hover { color: var(--c-accent); }
.drawer__body { flex: 1; overflow-y: auto; padding: 20px; }
.drawer__foot { padding: 14px 20px; border-top: 1px solid var(--c-border); }

.drawer-right-enter-active, .drawer-right-leave-active,
.drawer-left-enter-active, .drawer-left-leave-active,
.drawer-bottom-enter-active, .drawer-bottom-leave-active { transition: opacity 0.25s var(--ease); }
.drawer-right-enter-active .drawer, .drawer-right-leave-active .drawer,
.drawer-left-enter-active .drawer, .drawer-left-leave-active .drawer,
.drawer-bottom-enter-active .drawer, .drawer-bottom-leave-active .drawer { transition: transform 0.25s var(--ease); }
.drawer-right-enter-from, .drawer-right-leave-to,
.drawer-left-enter-from, .drawer-left-leave-to,
.drawer-bottom-enter-from, .drawer-bottom-leave-to { opacity: 0; }
.drawer-right-enter-from .drawer, .drawer-right-leave-to .drawer { transform: translateX(100%); }
.drawer-left-enter-from .drawer, .drawer-left-leave-to .drawer { transform: translateX(-100%); }
.drawer-bottom-enter-from .drawer, .drawer-bottom-leave-to .drawer { transform: translateY(100%); }
@media (prefers-reduced-motion: reduce) {
  .drawer-right-enter-active .drawer, .drawer-right-leave-active .drawer,
  .drawer-left-enter-active .drawer, .drawer-left-leave-active .drawer,
  .drawer-bottom-enter-active .drawer, .drawer-bottom-leave-active .drawer { transition: none; }
}
</style>
