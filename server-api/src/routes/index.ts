import { Router } from 'express'
import { catalogRouter } from './catalog'
import { contentRouter } from './content'
import { productsRouter } from './products'
import { searchRouter } from './search'

export const apiRouter = Router()

apiRouter.get('/health', (_req, res) => {
  res.json({ data: { status: 'ok' } })
})
apiRouter.use('/products', productsRouter)
apiRouter.use('/search', searchRouter)
apiRouter.use('/', catalogRouter)
apiRouter.use('/', contentRouter)
