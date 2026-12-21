import type { CartItem, Coupon, ShippingOption } from '~/types'

export const SHIPPING_FEE = 129
export const FREE_SHIPPING_THRESHOLD = 3500

export function cartItemKey(productId: string, size: string, color: string): string {
  return `${productId}__${size}__${color}`
}

export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0)
}

export function calcDiscount(subtotal: number, coupon: Coupon | null): number {
  if (!coupon || subtotal < coupon.minSubtotal) return 0
  const raw = coupon.type === 'percent' ? (subtotal * coupon.value) / 100 : coupon.value
  return Math.min(Math.round(raw), subtotal)
}

/** Kargo ücreti indirim sonrası tutara göre hesaplanır */
export function calcShipping(amount: number, option?: Pick<ShippingOption, 'price' | 'freeOver'> | null): number {
  if (amount <= 0) return 0
  const price = option?.price ?? SHIPPING_FEE
  const freeOver = option === undefined || option === null ? FREE_SHIPPING_THRESHOLD : option.freeOver
  return freeOver !== null && amount >= freeOver ? 0 : price
}
