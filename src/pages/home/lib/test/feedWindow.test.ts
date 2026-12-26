import test from 'node:test'
import assert from 'node:assert/strict'
import { feedWindow } from '../feedWindow.ts'

for (const columns of [1, 3]) {
  test(`Прокрутка вниз и обратно, колонок: ${columns}`, () => {
    const step = 256.25
    const viewport = 900
    let count = 6

    // Имитируем вход в ленту, резкий переход далеко вниз и возврат к началу.
    for (const top of [1200, 0, -700, -250000, -800, 0]) {
      const range = feedWindow(count, columns, step, top, viewport)
      const { start, end, paddingTop, paddingBottom } = range
      const visibleRows = (end - start) / columns

      assert.ok(range.count >= count)
      assert.equal(range.count % 6, 0)
      assert.ok(visibleRows > 0 && visibleRows <= 3 * Math.ceil(viewport / step) + 1)
      assert.equal(paddingTop, start / columns * step)
      // Высота отрисованных рядов и обоих отступов должна совпадать с высотой всех рядов с учётом последнего зазора.
      assert.equal(paddingTop + visibleRows * step + paddingBottom, range.count / columns * step)
      assert.ok(top + paddingTop <= 0 || start === 0)
      assert.ok(top + end / columns * step >= viewport)
      count = range.count
    }
  })
}

test('При достижении порога подгрузки добавляется ровно одна порция', () => {
  const before = feedWindow(6, 1, 200, -400, 400)
  const after = feedWindow(6, 1, 200, -401, 400)

  assert.equal(before.count, 6)
  assert.equal(after.count, 12)
  assert.equal(feedWindow(after.count, 1, 200, 0, 400).count, 12)
})
