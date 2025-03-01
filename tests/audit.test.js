import {test} from 'node:test'
import assert from 'node:assert/strict'
import {startApi} from './support.js'

test('#401 tasks stay private to their owner', async t => {
  const api = await startApi(t)
  const ana = await api.signIn('ana')
  const task = (await ana('POST', '/api/tasks', {title: 'Private note'})).body
  const path = `/api/tasks/${task.id}`

  const allowed = []
  for (const name of ['ben', 'mira']) {
    const other = await api.signIn(name)
    for (const [method, body] of [['GET'], ['PATCH', {title: 'Changed'}], ['DELETE']]) {
      const {status} = await other(method, path, body)
      if (![403, 404].includes(status)) allowed.push(`${name} ${method} returned ${status}`)
    }
  }
  assert.deepEqual(allowed, [])
  assert.deepEqual((await ana('GET', path)).body, task)
})

test('#402 shop administration is limited to staff', async t => {
  const api = await startApi(t)
  const ben = await api.signIn('ben')
  const before = (await api.request('GET', '/api/products')).body
  const statuses = {
    add: (await ben('POST', '/api/admin/products', {name: 'Fake offer', price: 1})).status,
    remove: (await ben('DELETE', `/api/admin/products/${before[0].id}`)).status
  }
  assert.deepEqual(statuses, {add: 403, remove: 403})
  assert.deepEqual((await api.request('GET', '/api/products')).body, before)
})
