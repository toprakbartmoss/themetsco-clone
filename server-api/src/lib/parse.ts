import type { ProductQuery, ProductSort, ProductTypeSlug, Size } from '../../../types'
import { badRequest } from './errors'
import { DEFAULT_LIMIT, MAX_LIMIT } from './query'

const SORTS: readonly ProductSort[] = ['yeni', 'fiyat-artan', 'fiyat-azalan', 'cok-satan', 'indirim']
const TYPES: readonly ProductTypeSlug[] = ['oversize-tshirt', 'oversize-hoodie', 'sweatpant-jogger', 'short']
const SIZES: readonly Size[] = ['S', 'M', 'L', 'XL', 'XXL']

type Raw = Record<string, unknown>

function str(raw: Raw, key: string): string | undefined {
  const v = raw[key]
  if (v === undefined) return undefined
  if (typeof v !== 'string') throw badRequest(`'${key}' parametresi tek bir değer olmalı`)
  const t = v.trim()
  return t === '' ? undefined : t
}

function oneOf<T extends string>(raw: Raw, key: string, allowed: readonly T[]): T | undefined {
  const v = str(raw, key)
  if (v === undefined) return undefined
  if (!(allowed as readonly string[]).includes(v)) throw badRequest(`'${key}' geçersiz: ${v}. Geçerli değerler: ${allowed.join(', ')}`)
  return v as T
}

function int(raw: Raw, key: string, min: number, max?: number): number | undefined {
  const v = str(raw, key)
  if (v === undefined) return undefined
  if (!/^\d+$/.test(v)) throw badRequest(`'${key}' tam sayı olmalı`)
  const n = Number(v)
  if (n < min || (max !== undefined && n > max)) throw badRequest(`'${key}' ${min}${max !== undefined ? `–${max}` : ' veya üzeri'} aralığında olmalı`)
  return n
}

function price(raw: Raw, key: string): number | undefined {
  const v = str(raw, key)
  if (v === undefined) return undefined
  const n = Number(v)
  if (!Number.isFinite(n) || n < 0) throw badRequest(`'${key}' negatif olmayan bir sayı olmalı`)
  return n
}

function bool(raw: Raw, key: string): boolean | undefined {
  const v = str(raw, key)
  if (v === undefined) return undefined
  if (v === 'true' || v === '1') return true
  if (v === 'false' || v === '0') return false
  throw badRequest(`'${key}' true veya false olmalı`)
}

/** Yalnız sayfa/limit/sıralama: kampanya ve benzeri uçlar için */
export function parsePaging(raw: Raw): Pick<ProductQuery, 'page' | 'limit' | 'sort'> {
  const out: Pick<ProductQuery, 'page' | 'limit' | 'sort'> = {}
  const page = int(raw, 'page', 1)
  const limit = int(raw, 'limit', 1, MAX_LIMIT)
  const sort = oneOf(raw, 'sort', SORTS)
  if (page !== undefined) out.page = page
  if (limit !== undefined) out.limit = limit
  if (sort !== undefined) out.sort = sort
  return out
}

/** Sorgu dizgesini ProductQuery'ye çevirir; geçersiz değerde 400 fırlatır */
export function parseProductQuery(raw: Raw): ProductQuery {
  const query: ProductQuery = parsePaging(raw)
  const type = oneOf(raw, 'type', TYPES)
  const theme = str(raw, 'theme')
  const series = str(raw, 'series')
  const size = oneOf(raw, 'size', SIZES)
  const minPrice = price(raw, 'minPrice')
  const maxPrice = price(raw, 'maxPrice')
  const onSale = bool(raw, 'onSale')
  const q = str(raw, 'q')
  const idsRaw = str(raw, 'ids')
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) throw badRequest("'minPrice', 'maxPrice' değerinden büyük olamaz")
  if (type) query.type = type
  if (theme) query.theme = theme
  if (series) query.series = series
  if (size) query.size = size
  if (minPrice !== undefined) query.minPrice = minPrice
  if (maxPrice !== undefined) query.maxPrice = maxPrice
  if (onSale !== undefined) query.onSale = onSale
  if (q) query.q = q
  if (idsRaw) query.ids = idsRaw.split(',').map((s) => s.trim()).filter(Boolean)
  return query
}

/** Yalnız limit (varsayılanlı): new, bestsellers, related */
export function parseLimit(raw: Raw, fallback = DEFAULT_LIMIT): number {
  return int(raw, 'limit', 1, MAX_LIMIT) ?? fallback
}
