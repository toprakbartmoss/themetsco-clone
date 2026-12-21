import { Router } from 'express'
import type { ApiResponse, Banner, BannerPlacement, Campaign, Category, CategoryKind, MenuNode, ProductSummary, Series } from '../../../types'
import { banners, campaigns, categories, menu, products, series } from '../lib/data'
import { badRequest, notFound } from '../lib/errors'
import { parsePaging } from '../lib/parse'
import { queryProducts } from '../lib/query'

export const catalogRouter = Router()

const countFor = (c: Category): number =>
  products.filter((p) => (c.kind === 'type' ? p.type === c.slug : p.themes.includes(c.slug))).length
const withCount = (c: Category): Category => ({ ...c, productCount: countFor(c) })
const seriesWithCount = (s: Series): Series => ({ ...s, productCount: products.filter((p) => p.seriesSlug === s.slug).length })

catalogRouter.get('/categories', (req, res) => {
  const kind = req.query.kind
  if (kind !== undefined && kind !== 'type' && kind !== 'theme') throw badRequest("'kind' type veya theme olmalı")
  const list = categories.filter((c) => !kind || c.kind === (kind as CategoryKind)).map(withCount)
  res.json({ data: list } satisfies ApiResponse<Category[]>)
})

catalogRouter.get('/categories/:slug', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.slug)
  if (!category) throw notFound(`Kategori bulunamadı: ${req.params.slug}`)
  res.json({ data: withCount(category) } satisfies ApiResponse<Category>)
})

catalogRouter.get('/series', (_req, res) => {
  res.json({ data: series.map(seriesWithCount) } satisfies ApiResponse<Series[]>)
})

catalogRouter.get('/series/:slug', (req, res) => {
  const found = series.find((s) => s.slug === req.params.slug)
  if (!found) throw notFound(`Seri bulunamadı: ${req.params.slug}`)
  res.json({ data: seriesWithCount(found) } satisfies ApiResponse<Series>)
})

catalogRouter.get('/campaigns', (_req, res) => {
  res.json({ data: campaigns } satisfies ApiResponse<Campaign[]>)
})

/** Kampanya + sayfalı ürünleri: data = { campaign, products }, meta ürün sayfalamasıdır */
catalogRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) throw notFound(`Kampanya bulunamadı: ${req.params.slug}`)
  const result = queryProducts(products, { ...parsePaging(req.query), ids: campaign.productIds })
  res.json({ data: { campaign, products: result.data }, meta: result.meta } satisfies ApiResponse<{ campaign: Campaign; products: ProductSummary[] }>)
})

const PLACEMENTS: readonly BannerPlacement[] = ['home-hero', 'home-strip']
catalogRouter.get('/banners', (req, res) => {
  const placement = req.query.placement
  if (placement !== undefined && !PLACEMENTS.includes(placement as BannerPlacement)) throw badRequest(`'placement' geçersiz. Geçerli değerler: ${PLACEMENTS.join(', ')}`)
  const list = banners.filter((b) => !placement || b.placement === placement).sort((a, b) => a.order - b.order)
  res.json({ data: list } satisfies ApiResponse<Banner[]>)
})

catalogRouter.get('/menu', (_req, res) => {
  res.json({ data: menu } satisfies ApiResponse<MenuNode[]>)
})
