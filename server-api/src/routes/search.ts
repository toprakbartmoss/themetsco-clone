import { Router } from 'express'
import type { ApiResponse, ProductSummary, SearchSuggestion } from '../../../types'
import { categories, products, series } from '../lib/data'
import { badRequest } from '../lib/errors'
import { parseProductQuery } from '../lib/parse'
import { fold, queryProducts, sortProducts, toSummary } from '../lib/query'

export const searchRouter = Router()

const MAX_SUGGESTIONS = 8

searchRouter.get('/', (req, res) => {
  const query = parseProductQuery(req.query)
  if (!query.q) throw badRequest("'q' parametresi zorunlu")
  const result = queryProducts(products, query)
  res.json(result satisfies ApiResponse<ProductSummary[]>)
})

searchRouter.get('/suggestions', (req, res) => {
  const raw = req.query.q
  if (raw !== undefined && typeof raw !== 'string') throw badRequest("'q' tek bir değer olmalı")
  const q = fold((raw ?? '').trim())
  if (!q) {
    res.json({ data: [] } satisfies ApiResponse<SearchSuggestion[]>)
    return
  }
  const seriesHits: SearchSuggestion[] = series
    .filter((s) => fold(s.name).includes(q))
    .slice(0, 2)
    .map((s) => ({ kind: 'series', label: s.name.toUpperCase(), href: `/seri/${s.slug}`, image: s.logo }))
  const categoryHits: SearchSuggestion[] = categories
    .filter((c) => fold(c.name).includes(q))
    .slice(0, 2)
    .map((c) => ({ kind: 'category', label: c.name, href: `/koleksiyon/${c.slug}`, image: c.image }))
  const productHits: SearchSuggestion[] = sortProducts(
    products.filter((p) => fold(`${p.name} ${p.code}`).includes(q)),
    'cok-satan'
  )
    .slice(0, MAX_SUGGESTIONS - seriesHits.length - categoryHits.length)
    .map(toSummary)
    .map((p) => ({ kind: 'product', label: p.name, href: `/urun/${p.slug}`, image: p.images[0]?.src }))
  const data = [...productHits, ...seriesHits, ...categoryHits].slice(0, MAX_SUGGESTIONS)
  res.json({ data } satisfies ApiResponse<SearchSuggestion[]>)
})
