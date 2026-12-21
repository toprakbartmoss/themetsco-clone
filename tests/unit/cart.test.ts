import { describe, expect, it } from 'vitest'
import { calcDiscount, calcShipping, calcSubtotal, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from '../../utils/cart'
import { discountPercent, displayCase, formatPrice } from '../../utils/format'
import { safeRedirect } from '../../utils/redirect'
import type { CartItem, Coupon } from '../../types'

const item = (price: number, quantity: number): CartItem => ({
  key: `p${price}`, productId: `p${price}`, slug: 's', name: 'n', image: '', size: 'L', color: 'Siyah', price, oldPrice: null, quantity,
})
const percent10: Coupon = { code: 'HOSGELDIN10', description: '', type: 'percent', value: 10, minSubtotal: 750 }

describe('sepet hesapları', () => {
  it('ara toplam = fiyat × adet toplamı', () => {
    expect(calcSubtotal([item(849, 2), item(1249, 1)])).toBe(2947)
  })

  it('kupon alt limitin altında uygulanmaz, üstünde yuvarlanır', () => {
    expect(calcDiscount(700, percent10)).toBe(0)
    expect(calcDiscount(849, percent10)).toBe(85)
    expect(calcDiscount(100, { ...percent10, type: 'fixed', value: 500, minSubtotal: 0 })).toBe(100)
  })

  it('kargo eşiği', () => {
    expect(calcShipping(FREE_SHIPPING_THRESHOLD - 1)).toBe(SHIPPING_FEE)
    expect(calcShipping(FREE_SHIPPING_THRESHOLD)).toBe(0)
    expect(calcShipping(0)).toBe(0)
    expect(calcShipping(5000, { price: 199, freeOver: null })).toBe(199)
  })
})

describe('biçimleme ve güvenlik yardımcıları', () => {
  it('fiyat hedef sitedeki gibi ₺1.249', () => {
    expect(formatPrice(1249)).toBe('₺1.249')
  })

  it('indirim yüzdesi', () => {
    expect(discountPercent(849, 1250)).toBe(32)
    expect(discountPercent(849, null)).toBe(0)
  })

  it('safeRedirect dış adresleri reddeder', () => {
    expect(safeRedirect('/odeme/adres')).toBe('/odeme/adres')
    expect(safeRedirect('//evil.com')).toBe('/hesabim')
    expect(safeRedirect('/\\evil.com')).toBe('/hesabim')
    expect(safeRedirect('https://evil.com')).toBe('/hesabim')
    expect(safeRedirect(undefined)).toBe('/hesabim')
  })
})

describe('displayCase', () => {
  it('Türkçe ve İngilizce kelimeleri doğru küçültür', () => {
    expect(displayCase('OVERSIZE TİŞÖRT')).toBe('Oversize Tişört')
    expect(displayCase('VOID PILOT UYANIŞ OVERSIZE HOODIE')).toBe('Void Pilot Uyanış Oversize Hoodie')
    expect(displayCase('FİLM / DİZİ')).toBe('Film / Dizi')
  })
})
