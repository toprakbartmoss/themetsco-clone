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
 * "OVERSIZE TİŞÖRT" → "Oversize Tişört". Kategori adları Türkçe ve İngilizce kelime karışık olduğundan
 * 'tr' yerel ayarı "Oversıze" üretir; İ elle çevrilip İngilizce kurallarla küçültülür.
 */
export function displayCase(upper: string): string {
  return upper
    .replace(/İ/g, 'i')
    .toLocaleLowerCase('en')
    .replace(/(^|\s|\/)(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toLocaleUpperCase('tr'))
}
