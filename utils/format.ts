const priceFmt = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })
const dateFmt = new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })

/** 1249 → "₺1.249" (hedef sitedeki biçim) */
export function formatPrice(amount: number): string {
  return `₺${priceFmt.format(amount)}`
}

export function formatDate(iso: string): string {
  return dateFmt.format(new Date(iso))
}

export function discountPercent(price: number, oldPrice: number | null): number {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

/**
 * "OVERSIZE TİŞÖRT" → "Oversize Tişört". Adlarda Türkçe ve İngilizce kelimeler karışık:
 * Türkçe harf (ÇĞİÖŞÜ) içeren kelime 'tr', diğerleri 'en' kurallarıyla küçültülür
 * (yalnız 'tr' kullanılsa "Oversıze", yalnız 'en' kullanılsa "Uyaniş" çıkar).
 */
export function displayCase(upper: string): string {
  return upper
    .split(/(\s+|\/)/)
    .map((word) => {
      const lower = /[ÇĞİÖŞÜ]/.test(word) ? word.toLocaleLowerCase('tr') : word.toLocaleLowerCase('en')
      return lower.charAt(0).toLocaleUpperCase('tr') + lower.slice(1)
    })
    .join('')
}
