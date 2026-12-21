import cors from 'cors'
import express, { type ErrorRequestHandler, type RequestHandler } from 'express'
import { HttpError, notFound, toApiError } from './lib/errors'
import { apiRouter } from './routes'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api', apiRouter)

const notFoundHandler: RequestHandler = (req) => {
  throw notFound(`Uç bulunamadı: ${req.method} ${req.path}`)
}
app.use(notFoundHandler)

const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json(toApiError(err.code, err.message))
    return
  }
  // express.json gövde ayrıştırma hatası
  if (err instanceof SyntaxError) {
    res.status(400).json(toApiError('BAD_REQUEST', 'Geçersiz JSON gövdesi'))
    return
  }
  console.error(err)
  res.status(500).json(toApiError('INTERNAL', 'Beklenmeyen bir hata oluştu'))
}
app.use(errorHandler)

const port = Number(process.env.PORT) || 3001
app.listen(port, () => {
  console.log(`API hazır: http://localhost:${port}/api`)
})
