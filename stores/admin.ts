import { defineStore } from 'pinia'
import { collection, doc, getDoc, getDocs, limit, orderBy, query, updateDoc } from 'firebase/firestore'
import type { Order, OrderStatus } from '~/types'

/**
 * Yönetim paneli. Admin, Firestore'da admins/{uid} belgesi olan kullanıcıdır;
 * yetki istemcide değil güvenlik kurallarında denetlenir (bkz. firebase/firestore.rules).
 */
export const useAdminStore = defineStore('admin', () => {
  const isAdmin = ref(false)
  const checkedUid = ref<string | null>(null)
  const orders = ref<Order[]>([])
  const loading = ref(false)

  async function checkAdmin(): Promise<boolean> {
    const uid = useAuthStore().user?.uid ?? null
    if (!uid) {
      isAdmin.value = false
      checkedUid.value = null
      return false
    }
    if (checkedUid.value === uid) return isAdmin.value
    const { db } = useFirebase()
    isAdmin.value = (await getDoc(doc(db, 'admins', uid))).exists()
    checkedUid.value = uid
    return isAdmin.value
  }

  /** son 200 sipariş, yeniden eskiye */
  async function fetchOrders() {
    const { db } = useFirebase()
    loading.value = true
    try {
      const snap = await getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(200)))
      orders.value = snap.docs.map(d => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
    } finally {
      loading.value = false
    }
  }

  async function getOrder(id: string): Promise<Order | null> {
    const cached = orders.value.find(o => o.id === id)
    if (cached) return cached
    const { db } = useFirebase()
    const snap = await getDoc(doc(db, 'orders', id))
    return snap.exists() ? { ...(snap.data() as Omit<Order, 'id'>), id: snap.id } : null
  }

  async function updateStatus(id: string, status: OrderStatus) {
    const { db } = useFirebase()
    const updatedAt = new Date().toISOString()
    await updateDoc(doc(db, 'orders', id), { status, updatedAt })
    orders.value = orders.value.map(o => (o.id === id ? { ...o, status, updatedAt } : o))
  }

  return { isAdmin, orders, loading, checkAdmin, fetchOrders, getOrder, updateStatus }
})
