import { defineStore } from 'pinia'
import type { Address, ShippingOption } from '~/types'

export type CheckoutStep = 'adres' | 'kargo' | 'odeme'
export const CHECKOUT_STEPS: { key: CheckoutStep; label: string }[] = [
  { key: 'adres', label: 'Adres' },
  { key: 'kargo', label: 'Kargo' },
  { key: 'odeme', label: 'Ödeme' },
]

/** Çok adımlı ödeme akışının durumu; checkout-step middleware adım sırasını bununla denetler */
export const useCheckoutStore = defineStore('checkout', () => {
  const address = ref<Address | null>(null)
  const shippingOption = ref<ShippingOption | null>(null)

  const completed = computed<CheckoutStep[]>(() => {
    const done: CheckoutStep[] = []
    if (address.value) done.push('adres')
    if (address.value && shippingOption.value) done.push('kargo')
    return done
  })

  /** gidilebilecek en ileri adım */
  function canEnter(step: CheckoutStep): boolean {
    if (step === 'adres') return true
    if (step === 'kargo') return !!address.value
    return !!address.value && !!shippingOption.value
  }

  function setAddress(a: Address) {
    address.value = a
  }
  function setShipping(o: ShippingOption) {
    shippingOption.value = o
  }
  function reset() {
    address.value = null
    shippingOption.value = null
  }

  return { address, shippingOption, completed, canEnter, setAddress, setShipping, reset }
})
