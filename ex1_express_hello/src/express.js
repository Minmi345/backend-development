import { errorHandler } from '../middleware/errorHandler.js'
import express from 'express'
export const app = express()

//added before routes. order matters
import logger from 'morgan'
app.use(logger('dev',  { 
  immediate: true,
  skip: () => process.env.NODE_ENV === 'test' 
})
)

app.use(express.static('public'))

import { router } from './route/index.js'
app.use('/', router)


//added to the end. order matters
// 404 handler
app.use(errorHandler.notFoundDefault)

// Global error handler
app.use(errorHandler.errorDefault)
