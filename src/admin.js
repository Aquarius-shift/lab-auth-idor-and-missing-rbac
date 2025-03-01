import {Router} from 'express'

export function adminRoutes(data) {
  const router = Router()

  router.post('/products', (req, res) => {
    const {name, price} = req.body ?? {}
    if (typeof name !== 'string' || !name.trim() || !(typeof price === 'number' && price > 0)) {
      return res.status(400).json({error: 'name and a positive price are required'})
    }
    res.status(201).json(data.addProduct(name.trim(), price))
  })

  router.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!data.products.delete(id)) return res.status(404).json({error: 'Product not found'})
    res.json({deleted: id})
  })

  return router
}
