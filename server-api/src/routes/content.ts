import { Router } from 'express'
import type { ApiResponse, Coupon, FaqItem, Guide, InfoPage, ShippingOption, SizeChart } from '../../../types'
import { coupons, faq, guides, pages, shippingOptions, sizeCharts } from '../lib/data'
import { notFound } from '../lib/errors'

export const contentRouter = Router()

contentRouter.get('/pages/:slug', (req, res) => {
  const found = pages.find((p) => p.slug === req.params.slug)
  if (!found) throw notFound(`Sayfa bulunamadı: ${req.params.slug}`)
  res.json({ data: found } satisfies ApiResponse<InfoPage>)
})

contentRouter.get('/faq', (_req, res) => {
  res.json({ data: faq } satisfies ApiResponse<FaqItem[]>)
})

contentRouter.get('/guides', (_req, res) => {
  res.json({ data: guides } satisfies ApiResponse<Guide[]>)
})

contentRouter.get('/guides/:slug', (req, res) => {
  const found = guides.find((g) => g.slug === req.params.slug)
  if (!found) throw notFound(`Rehber bulunamadı: ${req.params.slug}`)
  res.json({ data: found } satisfies ApiResponse<Guide>)
})

contentRouter.get('/shipping-options', (_req, res) => {
  res.json({ data: shippingOptions } satisfies ApiResponse<ShippingOption[]>)
})

contentRouter.get('/coupons/:code', (req, res) => {
  const code = req.params.code.trim().toUpperCase()
  const found = coupons.find((c) => c.code === code)
  if (!found) throw notFound(`Geçersiz kupon kodu: ${req.params.code}`)
  res.json({ data: found } satisfies ApiResponse<Coupon>)
})

contentRouter.get('/size-charts', (_req, res) => {
  res.json({ data: sizeCharts } satisfies ApiResponse<SizeChart[]>)
})
