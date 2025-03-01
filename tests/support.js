import {createApp} from '../src/app.js'

export async function startApi(t) {
  const server = createApp().listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  t.after(() => {
    server.close()
    server.closeAllConnections()
  })
  const base = `http://127.0.0.1:${server.address().port}`

  const request = async (method, path, body, token) => {
    const response = await fetch(base + path, {
      method,
      headers: {'Content-Type': 'application/json', ...(token && {Authorization: `Bearer ${token}`})},
      body: body && JSON.stringify(body)
    })
    return {status: response.status, body: await response.json()}
  }

  return {
    request,
    async signIn(username) {
      const {body} = await request('POST', '/api/login', {username, password: `${username}-demo-pass`})
      return (method, path, data) => request(method, path, data, body.token)
    }
  }
}
