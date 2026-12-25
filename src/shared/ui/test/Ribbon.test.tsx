import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import Ribbon from '../Ribbon'

let container: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  container = document.createElement('div')
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function trackDrawing() {
  // Сохраняем только начало каждой линии, чтобы не накапливать все точки кадра.
  const starts: number[][] = []
  const colors: string[] = []
  let firstPoint = false

  const context = {
    clearRect: vi.fn(),
    stroke: vi.fn(),
    beginPath() {
      firstPoint = true
    },
    lineTo(x: number, y: number) {
      if (firstPoint) {
        starts.push([x, y])
        firstPoint = false
      }
    },
    createLinearGradient() {
      return {
        addColorStop(_offset: number, color: string) {
          colors.push(color)
        },
      }
    },
  }

  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as unknown as CanvasRenderingContext2D)

  return { starts, colors, ...context }
}

test('Без контекста 2D остаётся декоративный canvas заданного размера', () => {
  const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

  act(() => root.render(<Ribbon />))

  const canvas = container.querySelector('canvas')

  expect(getContext).toHaveBeenCalledWith('2d')
  expect(canvas?.getAttribute('aria-hidden')).toBe('true')
  expect(canvas?.width).toBe(1200)
  expect(canvas?.height).toBe(800)
})

test('Без индекса рисуется знак бесконечности, а с индексом — волна от левого края', () => {
  const drawing = trackDrawing()

  act(() => root.render(<Ribbon />))
  expect(drawing.clearRect).toHaveBeenCalledWith(0, 0, 1200, 800)
  expect(drawing.stroke).toHaveBeenCalledTimes(84)
  expect(drawing.starts[0][0]).toBe(1128)
  expect(drawing.colors[0]).toBe('hsla(178,98%,68%,.85)')

  act(() => root.render(<Ribbon index={1} />))
  expect(drawing.starts[84][0]).toBe(0)
  expect(drawing.colors.at(-3)).toBe('hsla(203,98%,68%,.85)')
})

test('Повторный рендер с тем же индексом не перерисовывает карточку', () => {
  const drawing = trackDrawing()

  act(() => root.render(<Ribbon index={7} />))
  act(() => root.render(<Ribbon index={7} />))
  expect(drawing.clearRect).toHaveBeenCalledOnce()
  expect(drawing.stroke).toHaveBeenCalledTimes(84)
})

test('Возврат к прежнему индексу восстанавливает форму и цвета', () => {
  const drawing = trackDrawing()

  function frame(index: number) {
    drawing.starts.length = 0
    drawing.colors.length = 0
    act(() => root.render(<Ribbon index={index} />))

    return { starts: [...drawing.starts], colors: [...drawing.colors] }
  }

  const initial = frame(3)
  const next = frame(4)

  expect(next.starts).not.toEqual(initial.starts)
  expect(next.colors).not.toEqual(initial.colors)
  expect(frame(3)).toEqual(initial)
  expect(drawing.clearRect).toHaveBeenCalledTimes(3)
})
