<script setup lang="ts">
import type { ProductQuery, ProductSort, ProductTypeSlug, Size } from '~/types'

/**
 * Listeleme filtresi. Masaüstünde hedef sitedeki gibi başlık barının altında açılan panel,
 * mobilde alttan açılan çekmece. Seçimler taslakta tutulur, UYGULA ile URL'ye yazılır.
 */
const props = withDefaults(defineProps<{
  modelValue: ProductQuery
  hideType?: boolean
  hideSeries?: boolean
}>(), { hideType: false, hideSeries: false })
const emit = defineEmits<{ 'update:modelValue': [value: ProductQuery] }>()

const catalog = useCatalogStore()
const ui = useUiStore()
const { isMobile } = useBreakpoint()

const desktopOpen = ref(false)
const mobileOpen = computed({
  get: () => ui.activeDrawer === 'filter',
  set: (v: boolean) => (v ? ui.openDrawer('filter') : ui.closeDrawer()),
})

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: 'yeni', label: 'En yeniler' },
  { value: 'cok-satan', label: 'En çok satanlar' },
  { value: 'fiyat-artan', label: 'Fiyat: düşükten yükseğe' },
  { value: 'fiyat-azalan', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'indirim', label: 'İndirim oranı' },
]
const SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL']
const PRICE_RANGES = [
  { label: '₺750 altı', min: undefined, max: 750 },
  { label: '₺750 – ₺1.000', min: 750, max: 1000 },
  { label: '₺1.000 – ₺1.500', min: 1000, max: 1500 },
  { label: '₺1.500 üzeri', min: 1500, max: undefined },
]

const draft = reactive<ProductQuery>({})
function syncDraft() {
  for (const k of Object.keys(draft) as (keyof ProductQuery)[]) draft[k] = undefined
  Object.assign(draft, props.modelValue)
}
watch(() => props.modelValue, syncDraft, { immediate: true, deep: true })

const activeCount = computed(() =>
  [props.modelValue.sort, props.modelValue.size, props.modelValue.type, props.modelValue.series, props.modelValue.minPrice ?? props.modelValue.maxPrice]
    .filter(v => v !== undefined).length,
)

// mobilde aynı içerik alttan açılan çekmecede, masaüstünde açılır panelde gösterilir
const DrawerShell = resolveComponent('DrawerShell')
const visible = computed(() => (isMobile.value ? true : desktopOpen.value))
const wrapper = computed(() =>
  isMobile.value
    ? { is: DrawerShell, attrs: { 'modelValue': mobileOpen.value, 'onUpdate:modelValue': (v: boolean) => (mobileOpen.value = v), 'side': 'bottom', 'title': 'FİLTRE' } }
    : { is: 'div', attrs: { class: 'fp__dropdown' } },
)

function toggle() {
  if (isMobile.value) mobileOpen.value = true
  else desktopOpen.value = !desktopOpen.value
}
function pick<K extends keyof ProductQuery>(key: K, value: ProductQuery[K]) {
  draft[key] = draft[key] === value ? undefined : value
}
function pickPrice(min?: number, max?: number) {
  const same = draft.minPrice === min && draft.maxPrice === max
  draft.minPrice = same ? undefined : min
  draft.maxPrice = same ? undefined : max
}
function apply() {
  emit('update:modelValue', { ...draft })
  desktopOpen.value = false
  mobileOpen.value = false
}
function resetAll() {
  emit('update:modelValue', {})
  desktopOpen.value = false
  mobileOpen.value = false
}
</script>

<template>
  <div class="fp">
    <button type="button" class="fp__toggle" :class="{ 'is-open': desktopOpen }" :aria-expanded="desktopOpen || mobileOpen" @click="toggle">
      <span>FİLTRE<template v-if="activeCount"> ({{ activeCount }})</template></span>
      <BaseIcon name="filter" :size="18" />
    </button>

    <component :is="wrapper.is" v-if="visible" v-bind="wrapper.attrs">
      <div class="fp__groups">
        <FilterGroup title="SIRALA" default-open>
          <div class="fp__options">
            <button v-for="o in SORT_OPTIONS" :key="o.value" type="button" class="fp__opt" :class="{ 'is-on': draft.sort === o.value }" @click="pick('sort', o.value)">{{ o.label }}</button>
          </div>
        </FilterGroup>
        <FilterGroup v-if="!hideType" title="ÜRÜN TÜRÜ">
          <div class="fp__options">
            <button v-for="c in catalog.productTypes" :key="c.slug" type="button" class="fp__opt" :class="{ 'is-on': draft.type === c.slug }" @click="pick('type', c.slug as ProductTypeSlug)">{{ c.name }}</button>
          </div>
        </FilterGroup>
        <FilterGroup v-if="!hideSeries" title="SERİ">
          <div class="fp__options">
            <button v-for="s in catalog.series" :key="s.slug" type="button" class="fp__opt" :class="{ 'is-on': draft.series === s.slug }" @click="pick('series', s.slug)">{{ s.name }}</button>
          </div>
        </FilterGroup>
        <FilterGroup title="BEDEN">
          <div class="fp__sizes">
            <SizeChip v-for="s in SIZES" :key="s" :label="s" :selected="draft.size === s" @click="pick('size', s)" />
          </div>
        </FilterGroup>
        <FilterGroup title="FİYAT ARALIĞI">
          <div class="fp__options">
            <button v-for="r in PRICE_RANGES" :key="r.label" type="button" class="fp__opt" :class="{ 'is-on': draft.minPrice === r.min && draft.maxPrice === r.max }" @click="pickPrice(r.min, r.max)">{{ r.label }}</button>
          </div>
        </FilterGroup>
      </div>
      <div class="fp__actions">
        <BaseButton @click="apply">UYGULA</BaseButton>
        <BaseButton variant="secondary" @click="resetAll">SIFIRLA</BaseButton>
      </div>
    </component>
  </div>
</template>

<style scoped>
.fp { position: relative; }
.fp__toggle {
  display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; min-width: 220px; height: 100%; min-height: var(--bar-h);
  padding: 0 16px; background: var(--c-surface-1); border: 1px solid var(--c-border); color: var(--c-text);
  font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps);
}
.fp__toggle:hover { border-color: var(--c-border-strong); }
.fp__toggle.is-open { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.fp__dropdown {
  position: absolute; right: 0; top: calc(100% + 6px); z-index: 20; width: 340px;
  display: flex; flex-direction: column; gap: 8px; max-height: 70vh; overflow-y: auto;
}
.fp__groups { display: flex; flex-direction: column; gap: 8px; }
.fp__options { display: flex; flex-direction: column; gap: 4px; }
.fp__opt {
  padding: 9px 12px; text-align: left; font-size: var(--fs-sm); background: var(--c-surface-2);
  border: 1px solid var(--c-border); color: var(--c-text-muted);
}
.fp__opt:hover { color: var(--c-text); }
.fp__opt.is-on { border-color: var(--c-accent); color: var(--c-accent); }
.fp__sizes { display: flex; flex-wrap: wrap; gap: 6px; }
.fp__actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }
</style>
