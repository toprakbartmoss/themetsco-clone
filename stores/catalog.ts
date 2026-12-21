import { defineStore } from 'pinia'
import type { Category, MenuNode, Series } from '~/types'

/** Menü, kategori ve seri listeleri: SSR'de bir kez çekilir, sayfalar arasında yeniden kullanılır */
export const useCatalogStore = defineStore('catalog', () => {
  const menu = ref<MenuNode[]>([])
  const categories = ref<Category[]>([])
  const series = ref<Series[]>([])
  const loaded = ref(false)

  const productTypes = computed(() => categories.value.filter(c => c.kind === 'type'))
  const themes = computed(() => categories.value.filter(c => c.kind === 'theme'))

  async function ensureLoaded() {
    if (loaded.value) return
    const { get } = useApi()
    const [m, c, s] = await Promise.all([
      get<MenuNode[]>('/menu'),
      get<Category[]>('/categories'),
      get<Series[]>('/series'),
    ])
    menu.value = m.data
    categories.value = c.data
    series.value = s.data
    loaded.value = true
  }

  const categoryBySlug = (slug: string) => categories.value.find(c => c.slug === slug)
  const seriesBySlug = (slug: string) => series.value.find(s => s.slug === slug)

  return { menu, categories, series, loaded, productTypes, themes, ensureLoaded, categoryBySlug, seriesBySlug }
})
