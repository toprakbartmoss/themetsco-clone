import type { OrderStatus } from '~/types'

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  'alindi': 'Sipariş alındı',
  'uretimde': 'Üretimde',
  'kargoda': 'Kargoda',
  'teslim-edildi': 'Teslim edildi',
  'iptal': 'İptal edildi',
}

/** Normal akış (iptal hariç), zaman çizelgesi sırası */
export const ORDER_FLOW: OrderStatus[] = ['alindi', 'uretimde', 'kargoda', 'teslim-edildi']

/** Firestore kurallarındaki izinli değerlerle aynı olmalı */
export const ORDER_STATUSES: OrderStatus[] = [...ORDER_FLOW, 'iptal']
