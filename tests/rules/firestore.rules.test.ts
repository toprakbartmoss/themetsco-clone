/**
 * Firestore güvenlik kuralı testleri. Emulator gerektirir:
 *   npm run test:rules   (firebase emulators:exec ile emulator'ü açıp kapatır)
 */
import { readFileSync } from 'node:fs'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'
import {
  assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { doc, getDoc, getDocs, collection, setDoc, updateDoc, deleteDoc } from 'firebase/firestore'

let env: RulesTestEnvironment

const order = (uid: string) => ({
  uid, status: 'alindi', total: 978, items: [{ productId: 'p-00001', quantity: 1 }], createdAt: '2026-12-22T10:00:00.000Z',
})

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-rules-test',
    firestore: { rules: readFileSync('firebase/firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 },
  })
})
afterAll(() => env.cleanup())

beforeEach(async () => {
  await env.clearFirestore()
  // kurallar devre dışıyken başlangıç verisi
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore()
    await setDoc(doc(db, 'admins/admin1'), { addedAt: '2026-12-22' })
    await setDoc(doc(db, 'orders/o-ali'), order('ali'))
    await setDoc(doc(db, 'orders/o-ayse'), order('ayse'))
  })
})

const as = (uid: string) => env.authenticatedContext(uid).firestore()

describe('siparişler', () => {
  it('kullanıcı kendi siparişini okur, başkasınınkini okuyamaz', async () => {
    await assertSucceeds(getDoc(doc(as('ali'), 'orders/o-ali')))
    await assertFails(getDoc(doc(as('ali'), 'orders/o-ayse')))
  })

  it('giriş yapmamış kullanıcı sipariş okuyamaz', async () => {
    await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'orders/o-ali')))
  })

  it('normal kullanıcı bütün siparişleri listeleyemez, admin listeler', async () => {
    await assertFails(getDocs(collection(as('ali'), 'orders')))
    await assertSucceeds(getDocs(collection(as('admin1'), 'orders')))
  })

  it('kullanıcı kendi siparişinin durumunu değiştiremez', async () => {
    await assertFails(updateDoc(doc(as('ali'), 'orders/o-ali'), { status: 'teslim-edildi' }))
  })

  it('admin yalnız durumu geçerli bir değere çevirebilir', async () => {
    const db = as('admin1')
    await assertSucceeds(updateDoc(doc(db, 'orders/o-ali'), { status: 'kargoda', updatedAt: '2026-12-22T12:00:00.000Z' }))
    await assertFails(updateDoc(doc(db, 'orders/o-ali'), { status: 'gecersiz' }))
    await assertFails(updateDoc(doc(db, 'orders/o-ali'), { total: 1 }))
    await assertFails(updateDoc(doc(db, 'orders/o-ali'), { status: 'kargoda', uid: 'admin1' }))
  })

  it('sipariş kimse tarafından silinemez', async () => {
    await assertFails(deleteDoc(doc(as('admin1'), 'orders/o-ali')))
    await assertFails(deleteDoc(doc(as('ali'), 'orders/o-ali')))
  })

  it('sipariş yalnız "alindi" durumunda ve kendi adına oluşturulur', async () => {
    const db = as('ali')
    await assertSucceeds(setDoc(doc(db, 'orders/yeni1'), order('ali')))
    await assertFails(setDoc(doc(db, 'orders/yeni2'), { ...order('ali'), status: 'kargoda' }))
    await assertFails(setDoc(doc(db, 'orders/yeni3'), order('ayse')))
  })
})

describe('admin rolü', () => {
  it('kullanıcı kendini admin yapamaz', async () => {
    await assertFails(setDoc(doc(as('ali'), 'admins/ali'), { addedAt: 'x' }))
  })

  it('kullanıcı yalnız kendi admin belgesine bakabilir', async () => {
    await assertSucceeds(getDoc(doc(as('admin1'), 'admins/admin1')))
    await assertSucceeds(getDoc(doc(as('ali'), 'admins/ali')))
    await assertFails(getDoc(doc(as('ali'), 'admins/admin1')))
  })
})
