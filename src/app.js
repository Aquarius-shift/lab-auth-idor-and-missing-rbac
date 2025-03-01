import express from 'express'
import {adminRoutes} from './admin.js'
import {createAuth} from './auth.js'
import {createData} from './data.js'
import {taskRoutes} from './tasks.js'

export function createApp() {
  const app = express()
  const data = createData()
  const {login, requireAuth} = createAuth(data)

  app.use(express.json())
  app.post('/api/login', login)
  app.get('/api/products', (req, res) => res.json([...data.products.values()]))
  app.use('/api/tasks', requireAuth, taskRoutes(data))
  app.use('/api/admin', requireAuth, adminRoutes(data))

  return app
}
