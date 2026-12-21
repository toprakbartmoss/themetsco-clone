import { defineStore } from 'pinia'
import { updateProfile, type User } from 'firebase/auth'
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
    // Önce Auth bilgisiyle hemen girişli say (middleware girişten hemen sonra geri sekmesin),
    // ardından Firestore profilini üzerine yaz.
    const fallback: AppUser = {
      uid: fbUser.uid,
      email: fbUser.email ?? '',
      displayName: fbUser.displayName ?? '',
      createdAt: new Date().toISOString(),
    }
    if (user.value?.uid !== fbUser.uid) user.value = fallback
    ready.value = true

    const { db } = useFirebase()
    const snap = await getDoc(doc(db, 'users', fbUser.uid))
    // kayıt sırasında createProfile daha önce bitmiş olabilir; boş profille ezme
    if (snap.exists()) user.value = snap.data() as AppUser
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
    const { auth } = useFirebase()
    if (auth.currentUser) await updateProfile(auth.currentUser, { displayName: data.displayName })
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
