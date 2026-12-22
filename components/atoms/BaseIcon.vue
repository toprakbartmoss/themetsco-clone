<script setup lang="ts">
export type IconName =
  | 'search' | 'cart' | 'user' | 'heart' | 'heart-filled' | 'whatsapp' | 'menu' | 'close'
  | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'chevron-up' | 'arrow-right'
  | 'plus' | 'minus' | 'trash' | 'filter' | 'eye' | 'zoom' | 'share' | 'check'
  | 'star' | 'star-half' | 'truck' | 'shield' | 'package' | 'map-pin' | 'edit'
  | 'log-out' | 'instagram' | 'alert' | 'refresh'

const props = withDefaults(defineProps<{
  name: IconName
  size?: number | string
  /** Erişilebilir ad; verilmezse ikon dekoratif sayılır */
  label?: string
}>(), { size: 20, label: undefined })

const STAR = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'
const HEART = 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z'

// "!" ile başlayan yol dolgulu çizilir
const ICONS: Record<IconName, string[]> = {
  'search': ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.3-4.3'],
  'cart': ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
  'user': ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  'heart': [HEART],
  'heart-filled': [`!${HEART}`],
  'whatsapp': ['M7.9 20A9 9 0 1 0 4 16.1L2 22z', 'M9 10c0 3 2 5 5 5l1-1.5-2-1-.8.7c-.8-.4-1.6-1.2-2-2l.7-.8-1-2z'],
  'menu': ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  'close': ['M18 6 6 18', 'm6 6 12 12'],
  'chevron-left': ['m15 18-6-6 6-6'],
  'chevron-right': ['m9 18 6-6-6-6'],
  'chevron-down': ['m6 9 6 6 6-6'],
  'chevron-up': ['m18 15-6-6-6 6'],
  'arrow-right': ['M5 12h14', 'm12 5 7 7-7 7'],
  'plus': ['M5 12h14', 'M12 5v14'],
  'minus': ['M5 12h14'],
  'trash': ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2', 'M10 11v6', 'M14 11v6'],
  'filter': ['M22 3H2l8 9.46V19l4 2v-8.54z'],
  'eye': ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  'zoom': ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.3-4.3', 'M11 8v6', 'M8 11h6'],
  'share': ['M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'm8.6 13.5 6.8 4', 'm15.4 6.5-6.8 4'],
  'check': ['M20 6 9 17l-5-5'],
  'star': [STAR],
  'star-half': [STAR, '!M12 2v15.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'],
  'truck': ['M1 3h15v13H1z', 'M16 8h4l3 3v5h-7z', 'M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  'shield': ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
  'package': ['m7.5 4.27 9 5.15', 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z', 'm3.3 7 8.7 5 8.7-5', 'M12 22V12'],
  'map-pin': ['M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  'edit': ['M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z'],
  'log-out': ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'm16 17 5-5-5-5', 'M21 12H9'],
  'instagram': ['M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z', 'M16 11.37a4 4 0 1 1-7.91 1.18 4 4 0 0 1 7.91-1.18z', 'M17.5 6.5h.01'],
  'alert': ['m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z', 'M12 9v4', 'M12 17h.01'],
  'refresh': ['M21 12a9 9 0 0 1-15.5 6.2L3 16', 'M3 21v-5h5', 'M3 12a9 9 0 0 1 15.5-6.2L21 8', 'M21 3v5h-5'],
}

const paths = computed(() => ICONS[props.name].map(p => (p.startsWith('!') ? { d: p.slice(1), fill: true } : { d: p, fill: false })))
</script>

<template>
  <svg
    class="icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
  >
    <path v-for="(p, i) in paths" :key="i" :d="p.d" :fill="p.fill ? 'currentColor' : 'none'" />
  </svg>
</template>

<style scoped>
.icon { flex: none; display: inline-block; }
</style>
