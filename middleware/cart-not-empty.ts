/** Boş sepetle ödeme adımlarına girilemez */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const cart = useCartStore()
  // sayfa doğrudan açıldıysa sepetin localStorage/Firestore'dan yüklenmesini bekle
  await cart.whenReady()
  if (cart.isEmpty) {
    useToast().info('Ödeme adımına geçmek için sepetinize ürün ekleyin.')
    return navigateTo('/sepet')
  }
})
