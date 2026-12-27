const { test } = require('node:test')
const assert = require('node:assert/strict')
const app = require('./server')

test('page one, literal search and bounded page sizes', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await require('node:events').once(server, 'listening')
  const url = `http://127.0.0.1:${server.address().port}`
  const Blog = require('./model/blog')
  const query = {
    where() { return this }, in() { return this }, sort() { return this },
    skip(value) { assert.equal(value, 0); return this },
    limit(value) { assert.equal(value, 100); return this },
    select() { return [] },
  }
  t.mock.method(Blog, 'find', filter => {
    assert.equal(filter.title.$regex, '\\[')
    return query
  })
  t.mock.method(Blog, 'countDocuments', async () => 0)
  const response = await fetch(url + '/blogs?page=0&search=%5B&limit=1000')
  assert.equal(response.status, 200)
  assert.equal((await response.json()).page, 1)
})
