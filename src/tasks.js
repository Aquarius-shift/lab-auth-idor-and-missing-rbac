import {Router} from 'express'

const validTitle = title => typeof title === 'string' && title.trim() !== ''

export function taskRoutes(data) {
  const router = Router()

  router.get('/', (req, res) => {
    res.json([...data.tasks.values()].filter(task => task.ownerId === req.user.id))
  })

  router.post('/', (req, res) => {
    if (!validTitle(req.body?.title)) return res.status(400).json({error: 'title is required'})
    res.status(201).json(data.addTask(req.user.id, req.body.title.trim()))
  })

  router.param('id', (req, res, next, id) => {
    req.task = data.tasks.get(Number(id))
    if (!req.task) return res.status(404).json({error: 'Task not found'})
    next()
  })

  router.get('/:id', (req, res) => {
    res.json(req.task)
  })

  router.patch('/:id', (req, res) => {
    const {title = req.task.title, done = req.task.done} = req.body ?? {}
    if (!validTitle(title) || typeof done !== 'boolean') {
      return res.status(400).json({error: 'title must be text and done must be true or false'})
    }
    Object.assign(req.task, {title: title.trim(), done})
    res.json(req.task)
  })

  router.delete('/:id', (req, res) => {
    data.tasks.delete(req.task.id)
    res.json({deleted: req.task.id})
  })

  return router
}
