export type ToastKind = 'success' | 'error' | 'info'

export interface ToastMessage {
  id: number
  kind: ToastKind
  message: string
  timeout: number
}

export type ModalName = 'login' | 'quick-view' | 'address' | 'size-chart'
export type DrawerName = 'mini-cart' | 'mobile-menu' | 'filter'
