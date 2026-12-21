/** Giriş/kayıt sayfaları: zaten girişliyse hesaba yönlendir */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (auth.isLoggedIn) {
    return navigateTo(safeRedirect(to.query.redirect))
  }
})
