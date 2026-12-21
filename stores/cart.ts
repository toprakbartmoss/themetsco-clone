import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, Coupon } from '~/types'

const LS_KEY = 'tmt-cart'
const MAX_QTY = 10

interface StoredCart {
  items: CartItem[]
  coupon: Coupon | null
}

/**
 * Misafirde sepet localStorage'da tutulur.
 * Giriş yapılınca Firestore `carts/{uid}` ile birleştirilir ve oradan devam eder.
 */
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const coupon = ref<Coupon | null>(null)
  const uid = ref<string | null>(null)
  /** localStorage / Firestore'dan ilk yükleme bitti mi (cart-not-empty middleware bekler) */
  const ready = ref(false)

  const count = computed(() => items.value.reduce((n, i) => n + i.quantity, 0))
  const subtotal = computed(() => calcSubtotal(items.value))
  const discount = computed(() => calcDiscount(subtotal.value, coupon.value))
  const shipping = computed(() => calcShipping(subtotal.value - discount.value))
  const total = computed(() => subtotal.value - discount.value + shipping.value)
  const remainingForFreeShipping = computed(() =>
    Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal.value - discount.value)),
  )
  const isEmpty = computed(() => items.value.length === 0)

  function addItem(input: Omit<CartItem, 'key'>) {
    const key = cartItemKey(input.productId, input.size, input.color)
    const existing = items.value.find(i => i.key === key)
    if (existing) existing.quantity = Math.min(MAX_QTY, existing.quantity + input.quantity)
    else items.value.push({ ...input, key, quantity: Math.min(MAX_QTY, input.quantity) })
  }

  function setQuantity(key: string, quantity: number) {
    const item = items.value.find(i => i.key === key)
    if (!item) return
    if (quantity <= 0) removeItem(key)
    else item.quantity = Math.min(MAX_QTY, quantity)
  }

  function removeItem(key: string) {
    items.value = items.value.filter(i => i.key !== key)
  }

  function clear() {
    items.value = []
    coupon.value = null
  }

  async function applyCoupon(code: string): Promise<string | null> {
    try {
      const { get } = useApi()
      const res = await get<Coupon>(`/coupons/${encodeURIComponent(code.trim().toUpperCase())}`)
      if (subtotal.value < res.data.minSubtotal) {
        return `Bu kupon ${formatPrice(res.data.minSubtotal)} ve üzeri alışverişlerde geçerlidir.`
      }
      coupon.value = res.data
      return null
    } catch {
      return 'Kupon kodu geçersiz.'
    }
  }

  function removeCoupon() {
    coupon.value = null
  }

  function whenReady(): Promise<void> {
    if (ready.value) return Promise.resolve()
    return new Promise((resolve) => {
      const stop = watch(ready, (r) => {
        if (r) {
          stop()
          resolve()
        }
      })
    })
  }

  // --- kalıcılık ---
  function restoreLocal() {
    try {
      const raw = localStorage.getItem(LS_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as StoredCart
      items.value = parsed.items ?? []
      coupon.value = parsed.coupon ?? null
    } catch {
      localStorage.removeItem(LS_KEY)
    }
  }

  async function syncWithRemote(userId: string) {
    const { db } = useFirebase()
    uid.value = userId
    const snap = await getDoc(doc(db, 'carts', userId))
    if (snap.exists()) {
      const remote = snap.data() as StoredCart
      const guestItems = items.value
      items.value = remote.items ?? []
      // misafirken eklenenleri uzak sepete ekle
      for (const g of guestItems) addItem(g)
      coupon.value = coupon.value ?? remote.coupon ?? null
    }
    localStorage.removeItem(LS_KEY)
    await persistRemote()
  }

  /** Çıkış yapıldığında: uzak sepetten kop ve ekranı temizle. Misafirken (uid yokken) hiçbir şey yapma. */
  function detachRemote() {
    if (!uid.value) return
    uid.value = null
    items.value = []
    coupon.value = null
  }

  async function persistRemote() {
    if (!uid.value) return
    const { db } = useFirebase()
    await setDoc(doc(db, 'carts', uid.value), {
      items: items.value,
      coupon: coupon.value,
      updatedAt: new Date().toISOString(),
    })
  }

  if (import.meta.client) {
    watch(
      [items, coupon],
      () => {
        if (uid.value) persistRemote().catch(() => {})
        else localStorage.setItem(LS_KEY, JSON.stringify({ items: items.value, coupon: coupon.value }))
      },
      { deep: true },
    )
  }

  return {
    items, coupon, ready, count, subtotal, discount, shipping, total, remainingForFreeShipping, isEmpty,
    addItem, setQuantity, removeItem, clear, applyCoupon, removeCoupon,
    restoreLocal, syncWithRemote, detachRemote, whenReady,
  }
})
