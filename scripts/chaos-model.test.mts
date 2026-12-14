import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sceneState } from '../src/features/home/chaos/chaos-model.ts'

test('at the top the mess is full and nothing is revealed', () => {
  assert.deepEqual(sceneState(0, 5), { mess: 1, active: 0, revealed: 0 })
})

test('the mess is fully gone by progress 0.35', () => {
  assert.equal(sceneState(0.35, 5).mess, 0)
  assert.equal(sceneState(0.9, 5).mess, 0)
})

test('mid-scroll reveals some but not all stages', () => {
  const { revealed } = sceneState(0.5, 5)
  assert.ok(revealed >= 1 && revealed <= 4, `revealed=${revealed}`)
})

test('at the end every stage is revealed and the last is active', () => {
  const s = sceneState(1, 5)
  assert.equal(s.revealed, 5)
  assert.equal(s.active, 4)
})

test('progress outside 0..1 clamps', () => {
  assert.deepEqual(sceneState(-3, 5), sceneState(0, 5))
  assert.deepEqual(sceneState(9, 5), sceneState(1, 5))
})

test('revealed never decreases as progress rises', () => {
  let last = 0
  for (let i = 0; i <= 100; i++) {
    const { revealed } = sceneState(i / 100, 5)
    assert.ok(revealed >= last, `dropped at ${i / 100}`)
    last = revealed
  }
})
