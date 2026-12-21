import { defineStore } from 'pinia'
import type { Address, DrawerName, ModalName, ProductTypeSlug, ToastKind, ToastMessage } from '~/types'

/** Modal, çekmece ve bildirimler — aynı anda tek modal ve tek çekmece açık olur */
export const useUiStore = defineStore('ui', () => {
  const activeModal = ref<ModalName | null>(null)
  const activeDrawer = ref<DrawerName | null>(null)
  const searchOpen = ref(false)
  const toasts = ref<ToastMessage[]>([])
  /** hızlı önizlemede gösterilecek ürün */
  const quickViewSlug = ref<string | null>(null)
  /** beden tablosu modalında gösterilecek ürün türü */
  const sizeChartType = ref<ProductTypeSlug>('oversize-tshirt')
  /** adres modalında düzenlenen adres (null = yeni adres) */
  const editingAddress = ref<Address | null>(null)
  let nextToastId = 1

  function openModal(name: ModalName) {
    activeDrawer.value = null
    searchOpen.value = false
    activeModal.value = name
  }
  function closeModal() {
    activeModal.value = null
  }
  function openDrawer(name: DrawerName) {
    activeModal.value = null
    searchOpen.value = false
    activeDrawer.value = name
  }
  function closeDrawer() {
    activeDrawer.value = null
  }
  function openQuickView(slug: string) {
    quickViewSlug.value = slug
    openModal('quick-view')
  }
  function openSizeChart(type: ProductTypeSlug) {
    sizeChartType.value = type
    openModal('size-chart')
  }
  function openAddressForm(address: Address | null = null) {
    editingAddress.value = address
    openModal('address')
  }
  function setSearch(open: boolean) {
    if (open) {
      activeModal.value = null
      activeDrawer.value = null
    }
    searchOpen.value = open
  }
  function closeAll() {
    activeModal.value = null
    activeDrawer.value = null
    searchOpen.value = false
  }

  function pushToast(kind: ToastKind, message: string, timeout = 3500) {
    const toast: ToastMessage = { id: nextToastId++, kind, message, timeout }
    toasts.value = [...toasts.value.slice(-2), toast]
    if (import.meta.client && timeout > 0) setTimeout(() => dismissToast(toast.id), timeout)
  }
  function dismissToast(id: number) {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  return {
    activeModal, activeDrawer, searchOpen, toasts, quickViewSlug, sizeChartType, editingAddress,
    openModal, closeModal, openDrawer, closeDrawer, openQuickView, openSizeChart, openAddressForm, setSearch, closeAll,
    pushToast, dismissToast,
  }
})
