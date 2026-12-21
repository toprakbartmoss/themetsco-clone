import type { ApiResponse } from '~/types'

type QueryValue = string | number | boolean | undefined | null | string[]
export type ApiQuery = Record<string, QueryValue>

/** Boş/undefined parametreleri at; dizileri virgülle birleştir */
function cleanQuery(query?: ApiQuery): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v === undefined || v === null || v === '') continue
    out[k] = Array.isArray(v) ? v.join(',') : v
  }
  return out
}

/**
 * Express katalog API'sine tipli istek.
 * SSR'de sunucu içi adres, tarayıcıda public adres kullanılır.
 */
export function useApi() {
  const config = useRuntimeConfig()
  const baseURL = import.meta.server ? config.apiBaseServer : config.public.apiBase

  function get<T>(path: string, query?: ApiQuery): Promise<ApiResponse<T>> {
    return $fetch<ApiResponse<T>>(path, { baseURL, query: cleanQuery(query) })
  }

  return { get }
}

/** API hata gövdesinden kullanıcıya gösterilecek mesaj */
export function apiErrorMessage(err: unknown): string {
  if (err && typeof err === 'object' && 'data' in err) {
    const data = (err as { data?: { error?: { message?: string } } }).data
    if (data?.error?.message) return data.error.message
  }
  return 'Bir şeyler ters gitti. Lütfen tekrar deneyin.'
}
