
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import userRoutes from './routes/user.routes.js'
import contactRoutes from './routes/contact.routes.js'
import projectRoutes from './routes/project.routes.js'
import qualificationRoutes from './routes/qualification.routes.js'
import authRoutes from './routes/auth.routes.js'
import errorHandler from './controllers/error.controller.js'
import config from '../config/config.js'

const app = express()
app.use(cors())
app.use(helmet())
app.use(compress())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/', authRoutes)
app.use('/', userRoutes)
app.use('/', contactRoutes)
app.use('/', projectRoutes);
app.use('/', qualificationRoutes);

if (config.env === 'production') {
  const clientDist = fileURLToPath(new URL('../client/dist/', import.meta.url))
  const clientIndex = fileURLToPath(new URL('../client/dist/index.html', import.meta.url))

  app.use(express.static(clientDist))
  app.get('*', (req, res, next) => {
    const reservedPath = /^\/(?:api|auth|assets)(?:\/|$)/.test(req.path)
    if (reservedPath || extname(req.path) || !req.accepts('html')) return next()
    res.sendFile(clientIndex)
  })
} else {
  app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to My Portfolio API.' })
  })
}

app.use(errorHandler.handleError)
export default app
