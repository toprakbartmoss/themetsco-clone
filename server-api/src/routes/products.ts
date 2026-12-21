import { Router } from 'express'
import type { ApiResponse, Paginated, Product, ProductSummary } from '../../../types'
import { products } from '../lib/data'
import { notFound } from '../lib/errors'
import { parseLimit, parseProductQuery } from '../lib/parse'
import { queryProducts, sortProducts, toSummary } from '../lib/query'

export const productsRouter = Router()

productsRouter.get('/', (req, res) => {
  const result: Paginated<ProductSummary> = queryProducts(products, parseProductQuery(req.query))
  res.json(result satisfies ApiResponse<ProductSummary[]>)
})

productsRouter.get('/new', (req, res) => {
  const limit = parseLimit(req.query)
  const data = sortProducts(products.filter((p) => p.isNew), 'yeni').slice(0, limit).map(toSummary)
  res.json({ data } satisfies ApiResponse<ProductSummary[]>)
})

productsRouter.get('/bestsellers', (req, res) => {
  const limit = parseLimit(req.query)
  const data = sortProducts(products, 'cok-satan').slice(0, limit).map(toSummary)
  res.json({ data } satisfies ApiResponse<ProductSummary[]>)
})

const findProduct = (slug: string): Product => {
  const product = products.find((p) => p.slug === slug)
  if (!product) throw notFound(`Ürün bulunamadı: ${slug}`)
  return product
}

productsRouter.get('/:slug', (req, res) => {
  res.json({ data: findProduct(req.params.slug) } satisfies ApiResponse<Product>)
})

productsRouter.get('/:slug/related', (req, res) => {
  const base = findProduct(req.params.slug)
  const limit = parseLimit(req.query, 8)
  const score = (p: Product): number => (p.seriesSlug === base.seriesSlug ? 2 : 0) + (p.themes.some((t) => base.themes.includes(t)) ? 1 : 0)
  const related = sortProducts(products.filter((p) => p.id !== base.id && score(p) > 0), 'cok-satan')
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
    .map(toSummary)
  res.json({ data: related } satisfies ApiResponse<ProductSummary[]>)
})
