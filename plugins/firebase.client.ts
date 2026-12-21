import { initializeApp, getApps } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

/**
 * Firebase yalnız tarayıcıda başlatılır (.client.ts).
 * Yapılandırma .env → runtimeConfig.public üzerinden gelir; anahtar koda yazılmaz.
 */
export default defineNuxtPlugin({
  name: 'firebase',
  setup() {
    const cfg = useRuntimeConfig().public
    // Nuxt .env'deki "true" değerini boolean'a çevirir; ikisini de kabul et
    const useEmulator = String(cfg.firebaseUseEmulator) === 'true'

    const app = getApps()[0] ?? initializeApp({
      apiKey: cfg.firebaseApiKey || 'demo-key',
      authDomain: cfg.firebaseAuthDomain,
      projectId: cfg.firebaseProjectId || 'demo-themetsco',
      storageBucket: cfg.firebaseStorageBucket,
      messagingSenderId: cfg.firebaseMessagingSenderId,
      appId: cfg.firebaseAppId,
    })

    const auth = getAuth(app)
    const db = getFirestore(app)

    if (useEmulator) {
      connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      connectFirestoreEmulator(db, '127.0.0.1', 8080)
    }

    return { provide: { firebase: { auth, db } } }
  },
})
