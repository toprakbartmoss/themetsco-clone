/**
 * Firebase Emulator'e örnek veri yükler: 1 test kullanıcısı, adres, sipariş ve yorum.
 * Kullanım: önce `npm run emulators`, sonra `npm run seed`.
 * Yalnız emulator'e bağlanır; gerçek projeye veri yazmaz.
 */
import { readFileSync } from 'node:fs'
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { addDoc, collection, connectFirestoreEmulator, doc, getFirestore, setDoc } from 'firebase/firestore'
import type { AppUser, CartItem, Order, Product, Review } from '../types'

// Yalnız yerel emulator için test hesabı (gerçek bir hesap değildir)
const TEST_USER = { email: 'test@themetsco.test', password: 'Deneme1234', name: 'Test Kullanıcı' }

const app = initializeApp({ apiKey: 'demo-key', projectId: 'demo-themetsco' })
const auth = getAuth(app)
const db = getFirestore(app)
connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
connectFirestoreEmulator(db, '127.0.0.1', 8080)

const products = JSON.parse(readFileSync(new URL('../server-api/data/products.json', import.meta.url), 'utf8')) as Product[]

async function main() {
  let cred
  try {
    cred = await createUserWithEmailAndPassword(auth, TEST_USER.email, TEST_USER.password)
    await updateProfile(cred.user, { displayName: TEST_USER.name })
  } catch {
    cred = await signInWithEmailAndPassword(auth, TEST_USER.email, TEST_USER.password)
  }
  const uid = cred.user.uid

  const profile: AppUser = { uid, email: TEST_USER.email, displayName: TEST_USER.name, phone: '05000000000', createdAt: '2026-11-01T10:00:00.000Z' }
  await setDoc(doc(db, 'users', uid), profile)

  const address = {
    uid, title: 'Ev', fullName: TEST_USER.name, phone: '05000000000', city: 'Muğla', district: 'Menteşe',
    line: 'Örnek Mahallesi, Deneme Sokak No: 1 Daire: 2', postalCode: '48000', isDefault: true,
  }
  await addDoc(collection(db, 'addresses'), address)

  const [p1, p2] = products
  if (!p1 || !p2) throw new Error('Ürün verisi yok; önce npm run data çalıştırın.')
  const items: CartItem[] = [p1, p2].map((p, i) => ({
    key: `${p.id}__L__Siyah`, productId: p.id, slug: p.slug, name: p.name, image: p.images[0]?.src ?? '',
    size: 'L', color: 'Siyah', price: p.price, oldPrice: p.oldPrice, quantity: i + 1,
  }))
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const order: Omit<Order, 'id'> = {
    uid, items,
    address: { title: address.title, fullName: address.fullName, phone: address.phone, city: address.city, district: address.district, line: address.line, postalCode: address.postalCode },
    shipping: { id: 'standart', carrier: 'DHL', label: 'Standart Kargo', price: 129 },
    payment: { method: 'kart', cardLast4: '4242', installments: 1 },
    subtotal, discount: 0, shippingCost: subtotal >= 3500 ? 0 : 129, total: subtotal + (subtotal >= 3500 ? 0 : 129),
    couponCode: null, status: 'alindi', createdAt: '2026-12-10T14:30:00.000Z',
  }
  await addDoc(collection(db, 'orders'), order)

  const review: Omit<Review, 'id'> = {
    productId: p1.id, productSlug: p1.slug, productName: p1.name, uid, authorName: TEST_USER.name,
    rating: 5, comment: 'Kumaşı kalın, baskı yıkamadan sonra da canlı kaldı. Kalıbı tam oversize.', createdAt: '2026-12-15T09:00:00.000Z',
  }
  await addDoc(collection(db, 'reviews'), review)

  console.log(`Seed tamam: ${TEST_USER.email} (uid ${uid}), 1 adres, 1 sipariş, 1 yorum.`)
  process.exit(0)
}

main().catch((err: unknown) => {
  console.error('Seed başarısız:', err)
  process.exit(1)
})
