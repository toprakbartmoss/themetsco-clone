import { defineStore } from 'pinia'
import type { User } from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import type { AppUser } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AppUser | null>(null)
  /** ilk onAuthStateChanged çağrısı geldi mi (middleware bunu bekler) */
  const ready = ref(false)
  const isLoggedIn = computed(() => !!user.value)

  async function setFromFirebase(fbUser: User | null) {
    if (!fbUser) {
      user.value = null
      ready.value = true
      return
    }
    const { db } = useFirebase()
    const snap = await getDoc(doc(db, 'users', fbUser.uid))
    user.value = snap.exists()
      ? (snap.data() as AppUser)
      : {
          uid: fbUser.uid,
          email: fbUser.email ?? '',
          displayName: fbUser.displayName ?? '',
          createdAt: new Date().toISOString(),
        }
    ready.value = true
  }

  async function createProfile(uid: string, data: Pick<AppUser, 'email' | 'displayName'>) {
    const { db } = useFirebase()
    const profile: AppUser = { uid, ...data, createdAt: new Date().toISOString() }
    await setDoc(doc(db, 'users', uid), profile)
    user.value = profile
  }

  async function updateProfileData(data: Pick<AppUser, 'displayName' | 'phone'>) {
    if (!user.value) return
    const { db } = useFirebase()
    await updateDoc(doc(db, 'users', user.value.uid), { ...data })
    user.value = { ...user.value, ...data }
  }

  /** ready olana kadar bekler (CSR middleware'lerinde) */
  function whenReady(): Promise<void> {
    if (ready.value) return Promise.resolve()
    return new Promise((resolve) => {
      const stop = watch(ready, (r) => {
        if (r) {
          stop()
          resolve()
        }
      })
    })
  }

  return { user, ready, isLoggedIn, setFromFirebase, createProfile, updateProfileData, whenReady }
})
