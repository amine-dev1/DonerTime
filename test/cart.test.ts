// Check of the cart logic. Run: node --test test/cart.test.ts (outside src/, so not part of the app build)
import assert from 'node:assert/strict'
import test from 'node:test'

// A fake localStorage and window events, in place before src/cart.ts loads (it reads storage when imported).
const KEY = 'doner-time-cart'
const disk = new Map<string, string>([[KEY, '{"le-berlinois": 2']]) // corrupt on purpose
let readBroken = true
let writeBroken = false
const handlers = new Map<string, (e: unknown) => void>()
Object.assign(globalThis, {
  addEventListener: (type: string, fn: (e: unknown) => void) => handlers.set(type, fn),
  removeEventListener: (type: string) => handlers.delete(type),
})
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => {
      if (readBroken) throw new Error('blocked')
      return disk.get(k) ?? null
    },
    setItem: (k: string, v: string) => {
      if (writeBroken) throw new Error('full')
      disk.set(k, v)
    },
  },
})

const cart = await import('../src/cart.ts')
const message = (c: cart.Cart) => decodeURIComponent(new URL(cart.orderUrl(c)).searchParams.get('text')!)

test('reading survives missing, corrupt or stale data', () => {
  assert.deepEqual(cart.getCart(), {}, 'localStorage throwing on read')
  for (const raw of [null, '', '{bad', 'null', '5', '"x"', '[1,2]', '{}']) assert.deepEqual(cart.parseCart(raw), {}, String(raw))
  const stale = '{"le-berlinois":2,"inconnu":3,"frites":0,"falafel":1.5,"houmous":100,"boisson":"2","doner-box":99,"shawarma-poulet":-1,"__proto__":1}'
  assert.deepEqual(cart.parseCart(stale), { 'le-berlinois': 2, 'doner-box': 99 })
})

test('add, decrement, remove, clear, and the 99 limit', () => {
  readBroken = false
  cart.add('le-berlinois')
  cart.add('le-berlinois')
  cart.add('frites')
  cart.add('inconnu') // ignored
  assert.deepEqual(cart.getCart(), { 'le-berlinois': 2, frites: 1 })
  assert.equal(cart.count(cart.getCart()), 3)
  assert.equal(cart.total(cart.getCart()), 95) // prices come from DISHES: 2 x 40 + 15
  cart.decrement('le-berlinois')
  assert.deepEqual(Object.entries(cart.getCart()), [['le-berlinois', 1], ['frites', 1]], 'order kept')
  cart.decrement('frites') // at 1, minus removes
  cart.remove('le-berlinois')
  assert.deepEqual(cart.getCart(), {})
  for (let i = 0; i < 120; i++) cart.add('boisson')
  assert.equal(cart.getCart().boisson, 99)
  cart.clear()
  assert.deepEqual(cart.getCart(), {})
})

test('state is saved, kept in step with other tabs, and survives a full storage', () => {
  cart.add('falafel')
  assert.deepEqual(JSON.parse(disk.get(KEY)!), { falafel: 1 })

  let calls = 0
  const stop = cart.subscribe(() => calls++)
  disk.set(KEY, '{"houmous":3}') // another tab wrote
  handlers.get('storage')!({ key: KEY })
  assert.deepEqual(cart.getCart(), { houmous: 3 })
  handlers.get('storage')!({ key: 'autre' }) // another key: nothing happens
  assert.equal(calls, 1)
  stop()
  assert.equal(handlers.has('storage'), false)

  writeBroken = true
  cart.add('houmous')
  assert.equal(cart.getCart().houmous, 4, 'kept in memory')
})

test('the WhatsApp message', () => {
  cart.clear()
  cart.add('le-berlinois')
  cart.add('le-berlinois')
  cart.add('frites')
  assert.equal(message(cart.getCart()), 'Bonjour Döner Time, je voudrais commander :\n• 2 × Le Berlinois — 80 DH\n• 1 × Frites — 15 DH\nTotal : 95 DH')
  assert.match(cart.orderUrl(cart.getCart()), /%0A/, 'newlines are encoded')
})
