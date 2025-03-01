import {randomBytes, scryptSync, timingSafeEqual} from 'node:crypto'

function account(id, username, role) {
  const salt = randomBytes(16)
  return {id, username, role, salt, passwordHash: scryptSync(`${username}-demo-pass`, salt, 32)}
}

export function createData() {
  const users = [account(1, 'ana', 'shopper'), account(2, 'ben', 'shopper'), account(3, 'mira', 'admin')]
  let nextTaskId = 1
  let nextProductId = 1
  const tasks = new Map()
  const products = new Map()

  const data = {
    tasks,
    products,
    findUser: id => users.find(user => user.id === id),
    verifyUser(username, password) {
      const user = users.find(candidate => candidate.username === username)
      if (!user || typeof password !== 'string') return
      return timingSafeEqual(scryptSync(password, user.salt, 32), user.passwordHash) ? user : undefined
    },
    addTask(ownerId, title) {
      const task = {id: nextTaskId++, ownerId, title, done: false}
      tasks.set(task.id, task)
      return task
    },
    addProduct(name, price) {
      const product = {id: nextProductId++, name, price}
      products.set(product.id, product)
      return product
    }
  }

  data.addTask(1, 'Collect parcel')
  data.addTask(2, 'Book bike service')
  data.addProduct('Desk lamp', 35)
  return data
}
