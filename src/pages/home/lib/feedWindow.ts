const batch = 6

// Диапазон [start, end) задаёт индексы карточек в DOM. Высоты и отступы измеряются в пикселях.
export function feedWindow(count: number, columns: number, step: number, top: number, viewport: number) {
  // Переводим нижнюю границу окна браузера в координаты сетки.
  const bottom = viewport - top
  // Держим по экрану в запасе для быстрого движения в обе стороны.
  const overscan = Math.ceil(viewport / step)
  const required = (Math.ceil(bottom / step) + overscan) * columns
  // При прокрутке вверх сохраняем уже достигнутую длину ленты.
  const total = Math.max(count, Math.ceil(required / batch) * batch)
  const rows = total / columns
  const first = Math.max(0, Math.floor(-top / step) - overscan)
  const last = Math.min(rows, Math.max(1, Math.ceil(bottom / step) + overscan))

  return {
    count: total,
    start: first * columns,
    end: last * columns,
    // Отступы заменяют скрытые ряды, сохраняя высоту страницы и положение прокрутки.
    paddingTop: first * step,
    paddingBottom: (rows - last) * step,
  }
}
