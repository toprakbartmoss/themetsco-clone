import type { CartItem, ShippingOption } from './cart'
import type { Address } from './user'

export type OrderStatus = 'alindi' | 'uretimde' | 'kargoda' | 'teslim-edildi' | 'iptal'

export interface PaymentSummary {
  method: 'kart'
  cardLast4: string
  installments: number
}

export interface Order {
  id: string
  uid: string
  items: CartItem[]
  address: Omit<Address, 'id' | 'uid' | 'isDefault'>
  shipping: Pick<ShippingOption, 'id' | 'carrier' | 'label' | 'price'>
  payment: PaymentSummary
  subtotal: number
  discount: number
  shippingCost: number
  total: number
  couponCode: string | null
  status: OrderStatus
  createdAt: string
  /** admin durumu son değiştirdiğinde */
  updatedAt?: string
}

export type OrderInput = Omit<Order, 'id' | 'uid' | 'status' | 'createdAt'>
