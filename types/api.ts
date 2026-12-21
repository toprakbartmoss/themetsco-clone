export interface PageMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  data: T
  meta?: PageMeta
}

export interface Paginated<T> {
  data: T[]
  meta: PageMeta
}

export type ApiErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL'

export interface ApiError {
  error: {
    code: ApiErrorCode
    message: string
  }
}

export interface SearchSuggestion {
  kind: 'product' | 'series' | 'category'
  label: string
  href: string
  image?: string
}
