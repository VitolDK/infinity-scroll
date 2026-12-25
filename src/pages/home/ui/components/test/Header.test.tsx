import { act } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from '../../test/render'
import Header from '../Header'

test.each([true, false])('Шапка показывает логотип и переключатель при light=%s', light => {
  const toggle = vi.fn()
  const { container, unmount } = render(<Header light={light} onToggleTheme={toggle} />)
  const button = container.querySelector('button')

  expect(container.querySelector('strong')?.textContent).toBe('Infinity Scroll')
  expect(button?.getAttribute('aria-label')).toBe('Сменить тему')
  expect(button?.querySelector(light ? '.lucide-moon' : '.lucide-sun')).toBeTruthy()
  act(() => button?.click())
  expect(toggle).toHaveBeenCalledOnce()
  unmount()
})
