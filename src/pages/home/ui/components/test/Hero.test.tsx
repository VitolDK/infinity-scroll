import { expect, test } from 'vitest'
import { render } from '../../test/render'
import Hero from '../Hero'

test('Вводный блок содержит заголовок, ссылку на ленту и декоративный рисунок', () => {
  const { container, unmount } = render(<Hero />)

  expect(container.querySelector('h1')?.textContent).toMatch(/Бесконечная\s*прокрутка/)
  expect(container.querySelector('a[href="#feed"]')?.textContent).toContain('К ленте')
  expect(container.querySelector('canvas')?.getAttribute('aria-hidden')).toBe('true')
  unmount()
})
