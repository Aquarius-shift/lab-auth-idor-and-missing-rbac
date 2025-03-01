import {randomBytes} from 'node:crypto'

export function createAuth(data) {
  const sessions = new Map()

  return {
    login(req, res) {
      const user = data.verifyUser(req.body?.username, req.body?.password)
      if (!user) return res.status(401).json({error: 'Incorrect username or password'})
      const token = randomBytes(32).toString('base64url')
      sessions.set(token, user.id)
      res.json({token})
    },

    requireAuth(req, res, next) {
      const [scheme, token] = (req.headers.authorization ?? '').split(' ')
      const user = scheme === 'Bearer' && data.findUser(sessions.get(token))
      if (!user) return res.status(401).json({error: 'Sign in required'})
      req.user = {id: user.id, username: user.username, role: user.role}
      next()
    }
  }
}
