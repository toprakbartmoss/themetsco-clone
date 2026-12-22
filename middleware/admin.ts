/** Yönetim sayfaları: giriş şart, ayrıca kullanıcının admins/{uid} belgesi olmalı */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (!auth.isLoggedIn) return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
  if (!(await useAdminStore().checkAdmin())) {
    useToast().error('Bu sayfayı görüntüleme yetkin yok.')
    return navigateTo('/hesabim')
  }
})
