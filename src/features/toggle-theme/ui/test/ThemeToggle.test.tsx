import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { ThemeToggle } from '@/features/toggle-theme'

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

test.each([true, false])('Кнопка предлагает противоположную тему при light=%s', light => {
  const container = document.createElement('div')
  const root = createRoot(container)
  const onToggle = vi.fn()

  try {
    act(() => root.render(<ThemeToggle light={light} onToggle={onToggle} />))
    const button = container.querySelector('button')

    expect(button?.getAttribute('aria-label')).toBe('Сменить тему')
    expect(button?.querySelectorAll('svg')).toHaveLength(1)
    expect(button?.querySelector(light ? '.lucide-moon' : '.lucide-sun')).toBeTruthy()
    expect(onToggle).not.toHaveBeenCalled()
  } finally {
    act(() => root.unmount())
  }
})

test('Каждый клик вызывает обработчик один раз, а иконка меняется только после обновления пропсов', () => {
  const container = document.createElement('div')
  const root = createRoot(container)
  const onToggle = vi.fn()

  try {
    act(() => root.render(<ThemeToggle light={false} onToggle={onToggle} />))
    act(() => container.querySelector('button')?.click())
    expect(onToggle).toHaveBeenCalledOnce()
    expect(container.querySelector('.lucide-sun')).toBeTruthy()

    act(() => root.render(<ThemeToggle light onToggle={onToggle} />))
    expect(container.querySelector('.lucide-moon')).toBeTruthy()
    expect(onToggle).toHaveBeenCalledOnce()
    act(() => container.querySelector('button')?.click())
    expect(onToggle).toHaveBeenCalledTimes(2)
  } finally {
    act(() => root.unmount())
  }
})
