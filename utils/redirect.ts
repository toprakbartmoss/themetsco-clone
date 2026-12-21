/** Yalnız site içi yollara izin ver: "/x" geçerli; "//x" ve "/\x" (protokol-göreli dış adres) geçersiz */
export function safeRedirect(value: unknown, fallback = '/hesabim'): string {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : fallback
}
