import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { feedWindow } from './feedWindow'

export function useVirtualFeed() {
  const grid = useRef<HTMLDivElement>(null)
  const [range, setRange] = useState({ count: 6, start: 0, end: 6, paddingTop: 0, paddingBottom: 0 })

  // Измеряем первые карточки до отрисовки кадра, чтобы сразу заполнить видимую область.
  useLayoutEffect(() => {
    const element = grid.current
    let columns: number
    let step: number

    if (!element) {
      return
    }

    const update = () => {
      const top = element.getBoundingClientRect().top
      const viewport = window.innerHeight

      setRange(previous => {
        const next = feedWindow(previous.count, columns, step, top, viewport)
        // Пока границы и отступы прежние, возвращаем тот же объект состояния.
        const unchanged = previous.count === next.count
          && previous.start === next.start
          && previous.end === next.end
          && previous.paddingTop === next.paddingTop
          && previous.paddingBottom === next.paddingBottom

        return unchanged ? previous : next
      })
    }

    // Все карточки одной высоты. Шаг ряда включает промежуток до следующего ряда.
    const measure = () => {
      const style = getComputedStyle(element)
      const height = element.firstElementChild?.getBoundingClientRect().height ?? 0

      // Берём число колонок из CSS, чтобы не дублировать условие мобильной вёрстки.
      columns = style.gridTemplateColumns.split(' ').length
      step = height + parseFloat(style.rowGap)
      update()
    }

    // Размер сетки может измениться и без изменения размера окна.
    // При скачке за пределы запаса React должен заменить ряды до следующего кадра.
    const onScroll = () => flushSync(update)

    const observer = new ResizeObserver(measure)

    measure()
    observer.observe(element)
    window.addEventListener('resize', measure)
    // При прокрутке меняется положение сетки, а размеры рядов уже известны.
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return { grid, ...range }
}
