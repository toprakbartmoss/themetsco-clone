import { onAuthStateChanged } from 'firebase/auth'

/** Firebase oturum değişikliklerini auth store'a aktarır; sepet/favori eşitlemesini tetikler */
export default defineNuxtPlugin({
  name: 'auth-listener',
  dependsOn: ['firebase'],
  setup() {
    const auth = useAuthStore()
    const cart = useCartStore()
    const favorites = useFavoritesStore()

    cart.restoreLocal()

    onAuthStateChanged(useFirebase().auth, async (fbUser) => {
      await auth.setFromFirebase(fbUser)
      try {
        if (fbUser) {
          await Promise.all([cart.syncWithRemote(fbUser.uid), favorites.syncWithRemote(fbUser.uid)])
        } else {
          cart.detachRemote()
          favorites.detachRemote()
        }
      } finally {
        cart.ready = true
      }
    })
  },
})
