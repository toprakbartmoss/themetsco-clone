/** Giriş gerektiren sayfalar: oturum yoksa /giris?redirect=... */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (!auth.isLoggedIn) {
    return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
  }
})
