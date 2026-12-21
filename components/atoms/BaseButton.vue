<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  loading?: boolean
  disabled?: boolean
  to?: string
  type?: 'button' | 'submit' | 'reset'
  /** Yalnız ikon içeren butonlar için erişilebilir ad */
  label?: string
  /** ikon metnin sağında (hedef sitedeki "KEŞFET →" gibi) */
  iconEnd?: boolean
}>(), { variant: 'primary', size: 'md', block: false, loading: false, disabled: false, to: undefined, type: 'button', label: undefined, iconEnd: false })

const NuxtLink = resolveComponent('NuxtLink')
const isLink = computed(() => !!props.to && !props.disabled)
const inactive = computed(() => props.disabled || props.loading)
</script>

<template>
  <component
    :is="isLink ? NuxtLink : 'button'"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--loading': loading, 'btn--icon-end': iconEnd }]"
    :to="isLink ? to : undefined"
    :type="isLink ? undefined : type"
    :disabled="isLink ? undefined : inactive"
    :aria-disabled="inactive || undefined"
    :aria-busy="loading || undefined"
    :aria-label="label"
  >
    <span v-if="loading" class="btn__spinner" aria-hidden="true" />
    <slot v-else name="icon" />
    <span v-if="$slots.default" class="btn__text"><slot /></span>
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  border: 1px solid transparent; border-radius: 0;
  font-weight: 600; font-size: var(--fs-sm); text-transform: uppercase; letter-spacing: var(--ls-caps);
  line-height: 1; white-space: nowrap; cursor: pointer;
  transition: background-color 0.15s var(--ease), color 0.15s var(--ease), border-color 0.15s var(--ease);
}
.btn--sm { min-height: 34px; padding: 0 12px; font-size: var(--fs-xs); }
.btn--md { min-height: 44px; padding: 0 20px; }
.btn--lg { min-height: 54px; padding: 0 28px; font-size: var(--fs-md); }
.btn--block { display: flex; width: 100%; }
.btn--icon-end { flex-direction: row-reverse; }

.btn--primary { background: var(--c-accent); color: var(--c-on-accent); }
.btn--primary:hover:not(:disabled) { background: var(--c-accent-hover); }
.btn--secondary { background: var(--c-surface-2); color: var(--c-text); border-color: var(--c-border); }
.btn--secondary:hover:not(:disabled) { border-color: var(--c-accent); color: var(--c-accent); }
.btn--outline { background: transparent; color: var(--c-text); border-color: var(--c-border-strong); }
.btn--outline:hover:not(:disabled) { border-color: var(--c-accent); color: var(--c-accent); }
.btn--ghost { background: transparent; color: var(--c-text); }
.btn--ghost:hover:not(:disabled) { color: var(--c-accent); }

.btn:disabled, .btn[aria-disabled='true'] { opacity: 0.45; cursor: not-allowed; }
.btn--loading { cursor: progress; }

.btn__spinner {
  width: 14px; height: 14px; border: 2px solid currentcolor; border-right-color: transparent;
  border-radius: 0; animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
