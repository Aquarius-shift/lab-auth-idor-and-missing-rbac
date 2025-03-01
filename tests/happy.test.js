import {test} from 'node:test'
import assert from 'node:assert/strict'
import {startApi} from './support.js'

test('an owner can create, read, edit and delete a task', async t => {
  const api = await startApi(t)
  const ana = await api.signIn('ana')
  const created = await ana('POST', '/api/tasks', {title: 'Water plants'})
  assert.equal(created.status, 201)
  const path = `/api/tasks/${created.body.id}`
  assert.equal((await ana('GET', path)).body.title, 'Water plants')
  const edited = await ana('PATCH', path, {done: true})
  assert.equal(edited.status, 200)
  assert.deepEqual([edited.body.title, edited.body.done], ['Water plants', true])
  assert.equal((await ana('DELETE', path)).status, 200)
  assert.equal((await ana('GET', path)).status, 404)
})

test('each task list shows only its owner\'s tasks', async t => {
  const api = await startApi(t)
  const titles = async name => (await (await api.signIn(name))('GET', '/api/tasks')).body.map(task => task.title)
  assert.deepEqual(await titles('ana'), ['Collect parcel'])
  assert.deepEqual(await titles('ben'), ['Book bike service'])
})

test('an admin can add and remove shop products', async t => {
  const api = await startApi(t)
  const mira = await api.signIn('mira')
  const created = await mira('POST', '/api/admin/products', {name: 'Notebook', price: 8})
  assert.equal(created.status, 201)
  const names = async () => (await api.request('GET', '/api/products')).body.map(product => product.name)
  assert.deepEqual(await names(), ['Desk lamp', 'Notebook'])
  assert.equal((await mira('DELETE', `/api/admin/products/${created.body.id}`)).status, 200)
  assert.deepEqual(await names(), ['Desk lamp'])
})

test('visitors must sign in and invalid input is refused', async t => {
  const api = await startApi(t)
  assert.equal((await api.request('GET', '/api/tasks/1')).status, 401)
  assert.equal((await api.request('POST', '/api/admin/products', {name: 'Mug', price: 5})).status, 401)
  assert.equal((await api.request('POST', '/api/login', {username: 'ana', password: 'wrong'})).status, 401)
  const ana = await api.signIn('ana')
  assert.equal((await ana('POST', '/api/tasks', {title: ' '})).status, 400)
  assert.equal((await ana('GET', '/api/tasks/9999')).status, 404)
})
