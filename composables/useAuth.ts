import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'

const AUTH_ERRORS: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/invalid-email': 'Geçersiz e-posta adresi.',
  'auth/user-not-found': 'Bu e-posta ile kayıtlı kullanıcı bulunamadı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/email-already-in-use': 'Bu e-posta adresiyle zaten bir hesap var.',
  'auth/weak-password': 'Şifre çok zayıf.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Bağlantı hatası. İnternet bağlantınızı kontrol edin.',
}

export function authErrorMessage(err: unknown): string {
  const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : ''
  return AUTH_ERRORS[code] ?? 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
}

export function useAuth() {
  const store = useAuthStore()

  /** onAuthStateChanged store'u güncelleyene kadar bekle; sonraki navigateTo auth middleware'ine takılmasın */
  function untilLoggedIn(uid: string): Promise<void> {
    if (store.user?.uid === uid) return Promise.resolve()
    return new Promise((resolve) => {
      const stop = watch(() => store.user?.uid, (v) => {
        if (v === uid) {
          stop()
          resolve()
        }
      })
    })
  }

  async function login(email: string, password: string) {
    const { auth } = useFirebase()
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
    await untilLoggedIn(cred.user.uid)
  }

  async function register(input: { name: string; email: string; password: string }) {
    const { auth } = useFirebase()
    const cred = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password)
    await updateProfile(cred.user, { displayName: input.name.trim() })
    await store.createProfile(cred.user.uid, { email: input.email.trim(), displayName: input.name.trim() })
    await untilLoggedIn(cred.user.uid)
  }

  async function resetPassword(email: string) {
    const { auth } = useFirebase()
    await sendPasswordResetEmail(auth, email.trim())
  }

  /** redirect null verilirse çıkıştan sonra sayfada kalınır */
  async function logout(redirect: string | null = '/') {
    const { auth } = useFirebase()
    await signOut(auth)
    if (redirect) await navigateTo(redirect)
  }

  return {
    user: computed(() => store.user),
    isLoggedIn: computed(() => store.isLoggedIn),
    ready: computed(() => store.ready),
    login,
    register,
    resetPassword,
    logout,
  }
}
