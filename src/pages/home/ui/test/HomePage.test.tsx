import { act } from 'react'
import { expect, test, vi } from 'vitest'
import HomePage from '../HomePage'
import { render } from './render'

test('Страница связывает ссылку с лентой и передаёт переключение темы', () => {
  const toggle = vi.fn()
  const { container, unmount } = render(<HomePage light={false} onToggleTheme={toggle} />)
  const link = container.querySelector('main a')

  expect(link?.getAttribute('href')).toBe('#feed')
  expect(container.querySelector('main #feed article')).toBeTruthy()
  act(() => container.querySelector<HTMLButtonElement>('header button')?.click())
  expect(toggle).toHaveBeenCalledOnce()
  unmount()
})
