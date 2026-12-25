import { act, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, vi } from 'vitest'

export function render(node: ReactNode) {
  const container = document.createElement('div')
  const root = createRoot(container)

  document.body.append(container)
  act(() => root.render(node))

  return { container, unmount: () => act(() => root.unmount()) }
}

// jsdom не рассчитывает размеры элементов. Эмулируем сетку с шагом ряда 200 px.
export const layout = { top: 0, columns: 3 }
export const disconnect = vi.fn()

beforeEach(() => {
  layout.top = 0
  layout.columns = 3
  disconnect.mockClear()
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('innerHeight', 400)
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect = disconnect
  })
  vi.stubGlobal('getComputedStyle', () => ({
    gridTemplateColumns: Array(layout.columns).fill('270px').join(' '),
    rowGap: '20px',
  }))
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    () => new DOMRect(0, layout.top, 270, 180),
  )
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})
