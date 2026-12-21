/** Saf doğrulama kuralları: her kural geçerliyse null, değilse hata mesajı döner */
export type Rule = (value: string) => string | null

const required = (msg = 'Bu alan zorunludur.'): Rule => v => (v.trim() ? null : msg)

const email = (): Rule => v =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'Geçerli bir e-posta adresi girin.'

const minLength = (n: number): Rule => v =>
  v.length >= n ? null : `En az ${n} karakter olmalıdır.`

const maxLength = (n: number): Rule => v =>
  v.length <= n ? null : `En fazla ${n} karakter olabilir.`

/** En az 8 karakter, bir harf ve bir rakam */
const strongPassword = (): Rule => v =>
  v.length >= 8 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(v) && /\d/.test(v)
    ? null
    : 'Şifre en az 8 karakter olmalı, harf ve rakam içermelidir.'

const sameAs = (other: () => string, msg = 'Şifreler eşleşmiyor.'): Rule => v =>
  v === other() ? null : msg

/** 05xx xxx xx xx */
const phoneTR = (): Rule => v =>
  /^0?5\d{9}$/.test(v.replace(/[\s()-]/g, '')) ? null : 'Geçerli bir cep telefonu girin (05xx xxx xx xx).'

const postalCode = (): Rule => v => (/^\d{5}$/.test(v.trim()) ? null : 'Posta kodu 5 haneli olmalıdır.')

export function luhnValid(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '')
  if (digits.length < 13 || digits.length > 19) return false
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i])
    if (i % 2 === 1) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return sum % 10 === 0
}

const cardNumber = (): Rule => v => (luhnValid(v) ? null : 'Kart numarası geçersiz.')

/** "AA/YY" biçimi ve geçmiş tarih kontrolü */
const cardExpiry = (now: Date = new Date()): Rule => v => {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v.trim())
  if (!m) return 'Son kullanma tarihi AA/YY biçiminde olmalıdır.'
  const month = Number(m[1])
  const year = 2000 + Number(m[2])
  if (month < 1 || month > 12) return 'Geçersiz ay.'
  const endOfMonth = new Date(year, month, 0, 23, 59, 59)
  return endOfMonth >= now ? null : 'Kartın son kullanma tarihi geçmiş.'
}

const cvv = (): Rule => v => (/^\d{3,4}$/.test(v.trim()) ? null : 'CVV 3 veya 4 haneli olmalıdır.')

export const rules = {
  required,
  email,
  minLength,
  maxLength,
  strongPassword,
  sameAs,
  phoneTR,
  postalCode,
  cardNumber,
  cardExpiry,
  cvv,
}

export function runRules(value: string, list: Rule[]): string | null {
  for (const rule of list) {
    const err = rule(value)
    if (err) return err
  }
  return null
}
