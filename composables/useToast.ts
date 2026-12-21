import type { ToastKind } from '~/types'

export function useToast() {
  const ui = useUiStore()
  const show = (kind: ToastKind, message: string, timeout = 3500) => ui.pushToast(kind, message, timeout)
  return {
    success: (m: string) => show('success', m),
    error: (m: string) => show('error', m, 5000),
    info: (m: string) => show('info', m),
  }
}
