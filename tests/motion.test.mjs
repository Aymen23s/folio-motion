import test from 'node:test'
import assert from 'node:assert/strict'
import { stickyTop, depth, step, swipe } from '../assets/motion.mjs'

test('tall sections finish scrolling before pinning', () => {
  assert.equal(stickyTop(936, 1586), -650)
  assert.equal(stickyTop(844, 700), 0)
})
test('a vertical scroll or tap does not switch clips', () => {
  assert.equal(swipe(6, 4), 0)
  assert.equal(swipe(40, 75), 0)
  assert.equal(swipe(-60, 3), 1)
  assert.equal(swipe(60, 3), -1)
})
test('first and last clips stay inside the collection', () => {
  assert.equal(step(0, -1, 4), 0)
  assert.equal(step(3, 1, 4), 3)
})
test('the center stays in focus', () => {
  assert.equal(depth(0).opacity, 1)
  assert.equal(depth(-1).opacity, depth(1).opacity)
  assert.ok(depth(1).opacity > depth(2).opacity)
})
