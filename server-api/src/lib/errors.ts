import type { ApiError, ApiErrorCode } from '../../../types'

export class HttpError extends Error {
  constructor(public readonly status: number, public readonly code: ApiErrorCode, message: string) {
    super(message)
    this.name = 'HttpError'
  }
}

export const badRequest = (message: string): HttpError => new HttpError(400, 'BAD_REQUEST', message)
export const notFound = (message: string): HttpError => new HttpError(404, 'NOT_FOUND', message)

export const toApiError = (code: ApiErrorCode, message: string): ApiError => ({ error: { code, message } })
