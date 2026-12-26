import { act } from 'react'
import { expect, test } from 'vitest'
import { layout, render } from '../../test/render'
import Feed from '../Feed'

test('Лента удаляет далёкие карточки и восстанавливает их номера при возврате', () => {
  const { container, unmount } = render(<Feed />)
  const grid = container.querySelector<HTMLElement>('.grid')!

  expect(grid.firstElementChild?.textContent).toBe('№ 001')
  layout.top = -2000
  act(() => { window.dispatchEvent(new Event('scroll')) })
  expect(grid.children).toHaveLength(18)
  expect(grid.firstElementChild?.textContent).toBe('№ 025')
  expect(grid.lastElementChild?.textContent).toBe('№ 042')
  expect(grid.style.paddingTop).toBe('1600px')
  expect(container.querySelector('small')?.textContent).toBe('42')

  layout.top = 0
  act(() => { window.dispatchEvent(new Event('scroll')) })
  expect(grid.firstElementChild?.textContent).toBe('№ 001')
  expect(grid.style.paddingBottom).toBe('2000px')
  unmount()
})

test('При скачке за пределы запаса видимые ряды обновляются до выхода из обработчика', ({ onTestFinished }) => {
  const { container, unmount } = render(<Feed />)
  const grid = container.querySelector<HTMLElement>('.grid')!

  onTestFinished(unmount)
  for (const top of [-20000, -8300, -400, 0]) {
    layout.top = top
    act(() => {
      window.dispatchEvent(new Event('scroll'))

      // Проверяем до завершения act, чтобы отложенный рендер не скрыл пустой кадр.
      const start = parseFloat(grid.style.paddingTop)
      const end = start + grid.children.length / 3 * 200

      expect(start).toBeLessThanOrEqual(Math.max(0, -top - 400))
      expect(end).toBeGreaterThanOrEqual(-top + 800)
    })
  }
})
