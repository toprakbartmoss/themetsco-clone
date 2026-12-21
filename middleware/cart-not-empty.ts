/** Boş sepetle ödeme adımlarına girilemez */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (cart.isEmpty) {
    useToast().info('Ödeme adımına geçmek için sepetinize ürün ekleyin.')
    return navigateTo('/sepet')
  }
})
