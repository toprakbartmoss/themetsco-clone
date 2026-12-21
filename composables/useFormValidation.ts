import type { Rule } from '~/utils/validators'

type Schema<F> = { [K in keyof F]?: Rule[] }

/**
 * Basit form doğrulama: alan bazlı kurallar, blur'da ve gönderimde kontrol.
 *   const { values, errors, validate, touch } = useFormValidation({ email: '' }, { email: [rules.required(), rules.email()] })
 */
export function useFormValidation<F extends Record<string, string>>(initial: F, schema: Schema<F>) {
  const values = reactive({ ...initial }) as F
  const errors = reactive({}) as Partial<Record<keyof F, string>>
  const touched = reactive({}) as Partial<Record<keyof F, boolean>>

  function validateField(field: keyof F): boolean {
    const list = schema[field] ?? []
    const err = runRules(values[field] ?? '', list)
    if (err) errors[field] = err
    else errors[field] = undefined
    return !err
  }

  function touch(field: keyof F) {
    touched[field] = true
    validateField(field)
  }

  /** Tüm alanları doğrular; geçerliyse true */
  function validate(): boolean {
    let ok = true
    for (const field of Object.keys(schema) as (keyof F)[]) {
      touched[field] = true
      if (!validateField(field)) ok = false
    }
    return ok
  }

  function reset(next: Partial<F> = {}) {
    Object.assign(values, initial, next)
    for (const k of Object.keys(errors) as (keyof F)[]) errors[k] = undefined
    for (const k of Object.keys(touched) as (keyof F)[]) touched[k] = false
  }

  // dokunulmuş alan değişince hatayı canlı güncelle
  watch(
    () => ({ ...values }),
    (now) => {
      for (const field of Object.keys(now) as (keyof F)[]) {
        if (touched[field]) validateField(field)
      }
    },
  )

  const isValid = computed(() => Object.values(errors).every(e => !e))

  return { values, errors, touched, touch, validate, validateField, reset, isValid }
}
