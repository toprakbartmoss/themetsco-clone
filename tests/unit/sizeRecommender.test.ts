import { describe, expect, it } from 'vitest'
import { recommendSize } from '../../utils/sizeRecommender'

describe('recommendSize', () => {
  it('orta boy ve kilo için oversize M önerir', () => {
    expect(recommendSize(175, 68, 'oversize')?.size).toBe('M')
  })
  it('daha dar kalıpta bir beden küçültür', () => {
    expect(recommendSize(175, 80, 'slim')?.size).toBe('M')
    expect(recommendSize(175, 80, 'oversize')?.size).toBe('L')
  })
  it('uzun boyda bir beden büyütür, kısa boyda küçültür', () => {
    expect(recommendSize(190, 68, 'oversize')?.size).toBe('L')
    expect(recommendSize(160, 68, 'oversize')?.size).toBe('S')
  })
  it('sınırlarda S ve XXL dışına çıkmaz', () => {
    expect(recommendSize(150, 40, 'slim')?.size).toBe('S')
    expect(recommendSize(205, 150, 'oversize')?.size).toBe('XXL')
  })
  it('geçersiz girişte null döner', () => {
    expect(recommendSize(Number.NaN, 70, 'oversize')).toBeNull()
    expect(recommendSize(100, 70, 'oversize')).toBeNull()
    expect(recommendSize(175, 300, 'oversize')).toBeNull()
  })
  it('açıklama metni üretir', () => {
    expect(recommendSize(175, 68, 'slim')?.explanation).toContain('Daha dar')
  })
})
