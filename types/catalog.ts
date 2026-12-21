export type ProductTypeSlug = 'oversize-tshirt' | 'oversize-hoodie' | 'sweatpant-jogger' | 'short'

export type CategoryKind = 'type' | 'theme'

export interface Category {
  id: string
  slug: string
  name: string
  kind: CategoryKind
  description: string
  image: string
  productCount?: number
}

/** Hedef sitedeki "seri / karakter" koleksiyonları — projede marka/mağaza karşılığı */
export interface Series {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  logo: string
  banner: string
  themeSlug: string
  productCount?: number
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  banner: string
  couponCode?: string
  discountRate: number
  productIds: string[]
  startsAt: string
  endsAt: string
}

export type BannerPlacement = 'home-hero' | 'home-strip'

export interface Banner {
  id: string
  placement: BannerPlacement
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
  image: string
  order: number
}

export interface MenuNode {
  label: string
  href?: string
  children?: MenuNode[]
}
