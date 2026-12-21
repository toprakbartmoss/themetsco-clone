import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner, Campaign, Category, Coupon, FaqItem, Guide, InfoPage, MenuNode, Product, Series, ShippingOption, SizeChart
} from '../../../types'

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'data')

function load<T>(file: string): T {
  return JSON.parse(readFileSync(join(DATA_DIR, file), 'utf-8')) as T
}

/** JSON dosyaları açılışta bir kez okunur */
export const products = load<Product[]>('products.json')
export const categories = load<Category[]>('categories.json')
export const series = load<Series[]>('series.json')
export const campaigns = load<Campaign[]>('campaigns.json')
export const banners = load<Banner[]>('banners.json')
export const coupons = load<Coupon[]>('coupons.json')
export const shippingOptions = load<ShippingOption[]>('shipping.json')
export const sizeCharts = load<SizeChart[]>('size-charts.json')
export const menu = load<MenuNode[]>('menu.json')
export const pages = load<InfoPage[]>('pages.json')
export const faq = load<FaqItem[]>('faq.json')
export const guides = load<Guide[]>('guides.json')
