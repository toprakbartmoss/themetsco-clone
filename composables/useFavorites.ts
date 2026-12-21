/** Favori (istek listesi) işlemleri; giriş yoksa giriş modalını açar */
export function useFavorites() {
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const ui = useUiStore()
  const toast = useToast()

  const isFavorite = (productId: string) => favorites.ids.includes(productId)

  async function toggle(productId: string) {
    if (!auth.isLoggedIn) {
      ui.openModal('login')
      toast.info('İstek listesine eklemek için giriş yapın.')
      return
    }
    const added = await favorites.toggle(productId)
    toast.success(added ? 'İstek listenize eklendi.' : 'İstek listenizden çıkarıldı.')
  }

  return { isFavorite, toggle, ids: computed(() => favorites.ids) }
}
