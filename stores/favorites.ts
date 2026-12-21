import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'

/** İstek listesi: Firestore `favorites/{uid}` belgesinde ürün id dizisi. Hedef sitedeki gibi giriş gerektirir. */
export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  const uid = ref<string | null>(null)
  const count = computed(() => ids.value.length)

  async function syncWithRemote(userId: string) {
    const { db } = useFirebase()
    uid.value = userId
    const snap = await getDoc(doc(db, 'favorites', userId))
    ids.value = snap.exists() ? ((snap.data().productIds as string[] | undefined) ?? []) : []
  }

  function detachRemote() {
    uid.value = null
    ids.value = []
  }

  /** eklendiyse true, çıkarıldıysa false */
  async function toggle(productId: string): Promise<boolean> {
    if (!uid.value) return false
    const added = !ids.value.includes(productId)
    ids.value = added ? [productId, ...ids.value] : ids.value.filter(id => id !== productId)
    const { db } = useFirebase()
    await setDoc(doc(db, 'favorites', uid.value), { productIds: ids.value, updatedAt: new Date().toISOString() })
    return added
  }

  return { ids, count, syncWithRemote, detachRemote, toggle }
})
