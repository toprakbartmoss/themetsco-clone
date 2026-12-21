import { describe, expect, it } from 'vitest'
import { luhnValid, rules, runRules } from '../../utils/validators'

describe('form kuralları', () => {
  it('e-posta', () => {
    expect(rules.email()('ali@ornek.com')).toBeNull()
    expect(rules.email()('ali@ornek')).not.toBeNull()
  })

  it('güçlü şifre harf ve rakam ister', () => {
    expect(rules.strongPassword()('Deneme12')).toBeNull()
    expect(rules.strongPassword()('sadeceharf')).not.toBeNull()
    expect(rules.strongPassword()('1234567')).not.toBeNull()
  })

  it('TR cep telefonu boşluk ve parantezle de geçer', () => {
    expect(rules.phoneTR()('0532 123 45 67')).toBeNull()
    expect(rules.phoneTR()('(532) 123-4567')).toBeNull()
    expect(rules.phoneTR()('0212 123 45 67')).not.toBeNull()
  })

  it('Luhn: test kartı geçerli, tek hane değişince geçersiz', () => {
    expect(luhnValid('4242 4242 4242 4242')).toBe(true)
    expect(luhnValid('4242 4242 4242 4241')).toBe(false)
    expect(luhnValid('1234')).toBe(false)
  })

  it('kart son kullanma tarihi: biçim ve geçmiş tarih', () => {
    const now = new Date(2026, 11, 21)
    expect(rules.cardExpiry(now)('12/26')).toBeNull()
    expect(rules.cardExpiry(now)('11/26')).toBe('Kartın son kullanma tarihi geçmiş.')
    expect(rules.cardExpiry(now)('13/27')).toBe('Geçersiz ay.')
    expect(rules.cardExpiry(now)('1227')).not.toBeNull()
  })

  it('runRules ilk hatayı döner', () => {
    expect(runRules('', [rules.required('Boş'), rules.email()])).toBe('Boş')
    expect(runRules('x', [rules.required(), rules.email()])).toBe('Geçerli bir e-posta adresi girin.')
  })
})
