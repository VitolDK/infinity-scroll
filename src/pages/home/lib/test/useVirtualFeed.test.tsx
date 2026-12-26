import { act } from 'react'
import { expect, test, vi } from 'vitest'
import { disconnect, layout, render } from '../../ui/test/render'
import { useVirtualFeed } from '../useVirtualFeed'

function Probe() {
  const { grid, start, end } = useVirtualFeed()

  return <div ref={grid}><output>{start}:{end}</output></div>
}

test('Хук пересчитывает окно при смене числа колонок и отключает наблюдение', () => {
  const remove = vi.spyOn(window, 'removeEventListener')
  const { container, unmount } = render(<Probe />)

  expect(container.textContent).toBe('0:12')
  // Повторное событие в пределах того же диапазона не должно менять окно.
  act(() => { window.dispatchEvent(new Event('scroll')) })
  expect(container.textContent).toBe('0:12')
  layout.columns = 1
  act(() => { window.dispatchEvent(new Event('resize')) })
  expect(container.textContent).toBe('0:4')
  layout.top = -800
  act(() => { window.dispatchEvent(new Event('scroll')) })
  expect(container.textContent).toBe('2:8')
  unmount()
  expect(disconnect).toHaveBeenCalledOnce()
  expect(remove).toHaveBeenCalledWith('resize', expect.any(Function))
  expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function))
})

test('Без подключённой сетки хук сохраняет начальную порцию и не запускает наблюдение', () => {
  function Detached() {
    const { count } = useVirtualFeed()

    return <output>{count}</output>
  }

  const { container, unmount } = render(<Detached />)

  expect(container.textContent).toBe('6')
  unmount()
  expect(disconnect).not.toHaveBeenCalled()
})

test('Хук подключает и отключает наблюдение даже без первой карточки', () => {
  function EmptyGrid() {
    const { grid } = useVirtualFeed()

    return <div ref={grid} />
  }

  const { container, unmount } = render(<EmptyGrid />)

  expect(container.firstElementChild?.childElementCount).toBe(0)
  unmount()
  expect(disconnect).toHaveBeenCalledOnce()
})
