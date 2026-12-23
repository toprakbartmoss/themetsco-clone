/** Yönetim sayfaları: giriş şart, ayrıca kullanıcının admins/{uid} belgesi olmalı */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  // giriş yoksa ya da hesap admin değilse yönetim giriş sayfası (orada durum açıklanır)
  if (!auth.isLoggedIn || !(await useAdminStore().checkAdmin())) {
    return navigateTo({ path: '/admin/giris', query: { redirect: to.fullPath } })
  }
})
