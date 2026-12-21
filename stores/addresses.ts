import { defineStore } from 'pinia'
import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where, writeBatch } from 'firebase/firestore'
import type { Address, AddressInput } from '~/types'

/** Firestore `addresses` koleksiyonu (uid alanıyla kullanıcıya bağlı) */
export const useAddressesStore = defineStore('addresses', () => {
  const list = ref<Address[]>([])
  const loading = ref(false)
  const defaultAddress = computed(() => list.value.find(a => a.isDefault) ?? list.value[0] ?? null)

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
      const snap = await getDocs(query(collection(db, 'addresses'), where('uid', '==', uid)))
      list.value = snap.docs.map(d => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
    } finally {
      loading.value = false
    }
  }

  /** varsayılan seçilirse diğerlerinin varsayılanlığı kaldırılır */
  async function clearDefaults(exceptId?: string) {
    const { db } = useFirebase()
    const batch = writeBatch(db)
    for (const a of list.value) {
      if (a.isDefault && a.id !== exceptId) batch.update(doc(db, 'addresses', a.id), { isDefault: false })
    }
    await batch.commit()
    list.value = list.value.map(a => (a.id === exceptId ? a : { ...a, isDefault: false }))
  }

  async function add(input: AddressInput): Promise<Address> {
    const uid = requireUid()
    const { db } = useFirebase()
    const data = { ...input, uid, isDefault: input.isDefault || list.value.length === 0 }
    if (data.isDefault) await clearDefaults()
    const ref = await addDoc(collection(db, 'addresses'), data)
    const created: Address = { ...data, id: ref.id }
    list.value.push(created)
    return created
  }

  async function update(id: string, input: AddressInput) {
    const { db } = useFirebase()
    if (input.isDefault) await clearDefaults(id)
    await updateDoc(doc(db, 'addresses', id), { ...input })
    list.value = list.value.map(a => (a.id === id ? { ...a, ...input } : a))
  }

  async function remove(id: string) {
    const { db } = useFirebase()
    await deleteDoc(doc(db, 'addresses', id))
    list.value = list.value.filter(a => a.id !== id)
  }

  return { list, loading, defaultAddress, fetch, add, update, remove }
})
