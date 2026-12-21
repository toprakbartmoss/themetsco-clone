import type { Size } from './product'

export interface CartItem {
  /** productId + beden + renk */
  key: string
  productId: string
  slug: string
  name: string
  image: string
  size: Size
  color: string
  price: number
  oldPrice: number | null
  quantity: number
}

export interface Coupon {
  code: string
  description: string
  type: 'percent' | 'fixed'
  value: number
  minSubtotal: number
}

export interface ShippingOption {
  id: 'standart' | 'hizli'
  carrier: string
  label: string
  description: string
  price: number
  freeOver: number | null
  etaDays: [number, number]
}
