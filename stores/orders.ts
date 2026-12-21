import { defineStore } from 'pinia'
import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, where } from 'firebase/firestore'
import type { Order, OrderInput } from '~/types'

/** Firestore `orders` koleksiyonu */
export const useOrdersStore = defineStore('orders', () => {
  const list = ref<Order[]>([])
  const loading = ref(false)

  function requireUid(): string {
    const uid = useAuthStore().user?.uid
    if (!uid) throw new Error('Giriş gerekli')
    return uid
  }

  async function fetch() {
    const uid = requireUid()
    const { db } = useFirebase()
    loading.value = true
    try {
      const snap = await getDocs(
        query(collection(db, 'orders'), where('uid', '==', uid), orderBy('createdAt', 'desc')),
      )
      list.value = snap.docs.map(d => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
    } finally {
      loading.value = false
    }
  }

  async function getById(id: string): Promise<Order | null> {
    const cached = list.value.find(o => o.id === id)
    if (cached) return cached
    const { db } = useFirebase()
    const snap = await getDoc(doc(db, 'orders', id))
    return snap.exists() ? { ...(snap.data() as Omit<Order, 'id'>), id: snap.id } : null
  }

  async function create(input: OrderInput): Promise<string> {
    const uid = requireUid()
    const { db } = useFirebase()
    const data: Omit<Order, 'id'> = { ...input, uid, status: 'alindi', createdAt: new Date().toISOString() }
    const ref = await addDoc(collection(db, 'orders'), data)
    list.value = [{ ...data, id: ref.id }, ...list.value]
    return ref.id
  }

  return { list, loading, fetch, getById, create }
})
