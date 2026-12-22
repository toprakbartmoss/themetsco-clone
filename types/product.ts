import type { ProductTypeSlug } from './catalog'

export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL'

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductImage {
  /** kart ve listeler için (600px) */
  src: string
  /** ürün detayı ve büyütme için (1200px); yoksa src kullanılır */
  large?: string
  alt: string
}

export interface ProductVariant {
  sku: string
  size: Size
  color: string
  stock: number
}

export interface Product {
  id: string
  code: string
  slug: string
  name: string
  type: ProductTypeSlug
  themes: string[]
  seriesSlug: string
  /** kartta görünen koleksiyon etiketleri */
  tags: string[]
  description: string
  details: string[]
  price: number
  oldPrice: number | null
  images: ProductImage[]
  colors: ProductColor[]
  sizes: Size[]
  variants: ProductVariant[]
  isNew: boolean
  soldCount: number
  rating: number
  reviewCount: number
  createdAt: string
}

/** Liste/kart için hafif ürün görünümü */
export type ProductSummary = Pick<
  Product,
  'id' | 'slug' | 'name' | 'type' | 'tags' | 'price' | 'oldPrice' | 'images' | 'isNew' | 'sizes' | 'colors' | 'rating' | 'reviewCount'
>

export type ProductSort = 'yeni' | 'fiyat-artan' | 'fiyat-azalan' | 'cok-satan' | 'indirim'

export interface ProductQuery {
  type?: ProductTypeSlug
  theme?: string
  series?: string
  size?: Size
  minPrice?: number
  maxPrice?: number
  onSale?: boolean
  q?: string
  ids?: string[]
  sort?: ProductSort
  page?: number
  limit?: number
}

export interface SizeChartRow {
  size: Size
  /** cm */
  chest: number
  length: number
  sleeve: number
}

export interface SizeChart {
  type: ProductTypeSlug
  rows: SizeChartRow[]
}
