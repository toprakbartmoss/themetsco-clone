export type FitPreference = 'oversize' | 'slim'
export type RecommendedSize = 'S' | 'M' | 'L' | 'XL' | 'XXL'

export interface SizeRecommendation {
  size: RecommendedSize
  explanation: string
}

const SIZES: RecommendedSize[] = ['S', 'M', 'L', 'XL', 'XXL']

/** Kilo eşikleri (kg): bu değerin altı ilgili beden */
const WEIGHT_STEPS = [60, 72, 84, 96]

/** Boy (cm) ve kilo (kg) ile beden önerir; geçersiz girişte null döner. */
export function recommendSize(heightCm: number, weightKg: number, fit: FitPreference): SizeRecommendation | null {
  if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg)) return null
  if (heightCm < 140 || heightCm > 220 || weightKg < 35 || weightKg > 200) return null

  let index = WEIGHT_STEPS.findIndex(limit => weightKg < limit)
  if (index === -1) index = SIZES.length - 1

  const notes: string[] = [`${weightKg} kg için temel beden ${SIZES[index]}.`]
  if (heightCm >= 185) {
    index += 1
    notes.push('Boyun 185 cm ve üzeri olduğu için bir beden büyüttük.')
  } else if (heightCm < 165) {
    index -= 1
    notes.push('Boyun 165 cm altında olduğu için bir beden küçülttük.')
  }
  if (fit === 'slim') {
    index -= 1
    notes.push('Daha dar kalıp istediğin için bir beden küçülttük.')
  } else {
    notes.push('Oversize kalıp zaten rahat durduğu için ek ayar yapmadık.')
  }

  const size = SIZES[Math.min(SIZES.length - 1, Math.max(0, index))] ?? 'M'
  return { size, explanation: notes.join(' ') }
}
