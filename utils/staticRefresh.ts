import type { LocationQuery } from 'vue-router'

/**
 * Statik derlemede (nuxt generate) her sayfanın verisi sorgu parametresi olmadan gömülür.
 * Sayfa ?sirala=, ?q= gibi parametrelerle doğrudan açıldıysa, ilk çizimden sonra veriyi
 * tarayıcıda gerçek sorguyla yeniden çek. SSR'de ve site içi geçişlerde bir şey yapmaz.
 */
export function refreshIfPrerendered(query: LocationQuery, refresh: () => Promise<unknown>) {
  if (!import.meta.client) return
  const nuxtApp = useNuxtApp()
  if (!nuxtApp.isHydrating || !nuxtApp.payload.prerenderedAt || !Object.keys(query).length) return
  onMounted(() => {
    refresh()
  })
}
