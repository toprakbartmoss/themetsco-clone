import { defineStore } from 'pinia'
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, where } from 'firebase/firestore'
import type { Review, ReviewInput } from '~/types'

/** Firestore `reviews`: herkes okur, yalnız sahibi yazar/siler (bkz. firestore.rules) */
export const useReviewsStore = defineStore('reviews', () => {
  const byProduct = ref<Record<string, Review[]>>({})
  const mine = ref<Review[]>([])

  const mapDocs = (docs: { id: string; data: () => unknown }[]) =>
    docs.map(d => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))

  async function fetchForProduct(productId: string) {
    const { db } = useFirebase()
    const snap = await getDocs(
      query(collection(db, 'reviews'), where('productId', '==', productId), orderBy('createdAt', 'desc')),
    )
    byProduct.value = { ...byProduct.value, [productId]: mapDocs(snap.docs) }
  }

  async function fetchMine() {
    const user = useAuthStore().user
    if (!user) return
    const { db } = useFirebase()
    const snap = await getDocs(
      query(collection(db, 'reviews'), where('uid', '==', user.uid), orderBy('createdAt', 'desc')),
    )
    mine.value = mapDocs(snap.docs)
  }

  async function add(input: ReviewInput) {
    const user = useAuthStore().user
    if (!user) throw new Error('Giriş gerekli')
    const { db } = useFirebase()
    const data: Omit<Review, 'id'> = {
      ...input,
      uid: user.uid,
      authorName: user.displayName || 'Müşteri',
      createdAt: new Date().toISOString(),
    }
    const ref = await addDoc(collection(db, 'reviews'), data)
    const created = { ...data, id: ref.id }
    byProduct.value = { ...byProduct.value, [input.productId]: [created, ...(byProduct.value[input.productId] ?? [])] }
    mine.value = [created, ...mine.value]
  }

  async function remove(review: Review) {
    const { db } = useFirebase()
    await deleteDoc(doc(db, 'reviews', review.id))
    mine.value = mine.value.filter(r => r.id !== review.id)
    const list = byProduct.value[review.productId]
    if (list) byProduct.value = { ...byProduct.value, [review.productId]: list.filter(r => r.id !== review.id) }
  }

  return { byProduct, mine, fetchForProduct, fetchMine, add, remove }
})
