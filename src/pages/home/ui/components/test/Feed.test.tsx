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
  expect(grid.children).toHaveLength(12)
  expect(grid.firstElementChild?.textContent).toBe('№ 028')
  expect(grid.lastElementChild?.textContent).toBe('№ 039')
  expect(grid.style.paddingTop).toBe('1800px')
  expect(container.querySelector('small')?.textContent).toBe('42')

  layout.top = 0
  act(() => { window.dispatchEvent(new Event('scroll')) })
  expect(grid.firstElementChild?.textContent).toBe('№ 001')
  expect(grid.style.paddingBottom).toBe('2200px')
  unmount()
})
