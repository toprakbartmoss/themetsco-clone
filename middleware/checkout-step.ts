import type { CheckoutStep } from '~/stores/checkout'

/** Ödeme adımlarının sırası: adres seçilmeden kargoya, kargo seçilmeden ödemeye geçilemez */
export default defineNuxtRouteMiddleware((to) => {
  const step = to.path.split('/')[2] as CheckoutStep | undefined
  if (!step) return navigateTo('/odeme/adres')
  const checkout = useCheckoutStore()
  if (!checkout.canEnter(step)) {
    return navigateTo(checkout.canEnter('kargo') ? '/odeme/kargo' : '/odeme/adres')
  }
})
