/** firebase.client.ts plugin'inin sağladığı auth ve Firestore örnekleri (yalnız istemcide) */
export function useFirebase() {
  const { $firebase } = useNuxtApp()
  if (!$firebase) throw new Error('Firebase yalnız tarayıcıda kullanılabilir.')
  return $firebase
}
