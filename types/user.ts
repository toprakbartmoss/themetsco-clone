export interface AppUser {
  uid: string
  email: string
  displayName: string
  phone?: string
  createdAt: string
}

export interface Address {
  id: string
  uid: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id' | 'uid'>

export interface Review {
  id: string
  productId: string
  productSlug: string
  productName: string
  uid: string
  authorName: string
  rating: number
  comment: string
  createdAt: string
}

export type ReviewInput = Pick<Review, 'productId' | 'productSlug' | 'productName' | 'rating' | 'comment'>
