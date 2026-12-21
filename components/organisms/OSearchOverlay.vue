<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

const ui = useUiStore()
const router = useRouter()
const { get } = useApi()

const term = ref('')
const debounced = useDebounce(term, 250)
const suggestions = ref<SearchSuggestion[]>([])
const loading = ref(false)
const recent = ref<string[]>([])
const RECENT_KEY = 'tmt-recent-search'

const open = computed({
  get: () => ui.searchOpen,
  set: (v: boolean) => ui.setSearch(v),
})

watch(open, (v) => {
  if (!v) return
  try {
    recent.value = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[]
  } catch {
    recent.value = []
  }
})

watch(debounced, async (q) => {
  if (q.trim().length < 2) {
    suggestions.value = []
    return
  }
  loading.value = true
  try {
    suggestions.value = (await get<SearchSuggestion[]>('/search/suggestions', { q })).data
  } catch {
    suggestions.value = []
  } finally {
    loading.value = false
  }
})

function submit(value = term.value) {
  const q = value.trim()
  if (!q) return
  recent.value = [q, ...recent.value.filter(r => r !== q)].slice(0, 6)
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent.value))
  } catch {
    // depolama kapalı
  }
  ui.setSearch(false)
  router.push({ path: '/arama', query: { q } })
}

const KIND_LABEL: Record<SearchSuggestion['kind'], string> = { product: 'Ürün', series: 'Seri', category: 'Kategori' }
</script>

<template>
  <ModalShell v-model="open" title="ARA" size="lg">
    <SearchInput v-model="term" data-autofocus @submit="submit()" @clear="term = ''" />

    <div class="so__body">
      <BaseSpinner v-if="loading" />

      <ul v-else-if="suggestions.length" class="so__list">
        <li v-for="s in suggestions" :key="s.href">
          <NuxtLink :to="s.href" class="so__item" @click="ui.setSearch(false)">
            <BaseImage v-if="s.image" :src="s.image" :alt="s.label" ratio="1/1" class="so__thumb" />
            <span class="so__label">{{ s.label }}</span>
            <span class="so__kind">{{ KIND_LABEL[s.kind] }}</span>
          </NuxtLink>
        </li>
        <li>
          <button type="button" class="so__all" @click="submit()">“{{ term }}” için tüm sonuçlar <BaseIcon name="arrow-right" :size="16" /></button>
        </li>
      </ul>

      <p v-else-if="debounced.trim().length >= 2" class="so__muted">Öneri bulunamadı. Enter ile tüm sonuçlarda arayabilirsin.</p>

      <div v-else-if="recent.length">
        <p class="so__title"><SectionMarker /> SON ARAMALAR</p>
        <div class="so__chips">
          <BaseButton v-for="r in recent" :key="r" variant="secondary" size="sm" @click="submit(r)">{{ r }}</BaseButton>
        </div>
      </div>
    </div>
  </ModalShell>
</template>

<style scoped>
.so__body { margin-top: 16px; min-height: 80px; }
.so__list { display: flex; flex-direction: column; gap: 6px; }
.so__item { display: flex; align-items: center; gap: 12px; padding: 8px; border: 1px solid var(--c-border); background: var(--c-surface-2); }
.so__item:hover { border-color: var(--c-accent); }
.so__thumb { width: 44px; flex-shrink: 0; }
.so__label { flex: 1; font-size: var(--fs-sm); font-weight: 600; text-transform: uppercase; }
.so__kind { font-size: var(--fs-xs); color: var(--c-text-muted); text-transform: uppercase; letter-spacing: var(--ls-caps); }
.so__all { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; padding: 12px; background: none; border: 1px dashed var(--c-border-strong); color: var(--c-accent); font-weight: 600; }
.so__muted { color: var(--c-text-muted); font-size: var(--fs-sm); }
.so__title { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: var(--fs-sm); margin-bottom: 10px; }
.so__chips { display: flex; flex-wrap: wrap; gap: 6px; }
</style>
