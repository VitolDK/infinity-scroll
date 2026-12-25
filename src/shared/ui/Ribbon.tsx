import { useEffect, useRef } from 'react'

interface RibbonProps {
  index?: number
}

export default function Ribbon({ index = 0 }: RibbonProps) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    const { sin, cos, PI } = Math

    if (!ctx) {
      return
    }

    ctx.clearRect(0, 0, 1200, 800)
    // Каждая линия сдвинута по фазе относительно соседней. Вместе они образуют ленту.
    for (let line = 0; line < 84; line++) {
      const a = line * PI / 42

      ctx.beginPath()
      for (let i = 0; i <= 720; i++) {
        const t = i * PI / 360
        const twist = a + 3 * t
        // Нулевой индекс рисует знак бесконечности, остальные задают форму волн в карточках.
        const x = index ? i * 1.7 : 600 + (444 + 84 * cos(twist)) * cos(t)
        const y = index
          ? 390 + 175 * sin(t * (1 + index % 4 / 3) + index + a / 5)
            + 90 * cos(2 * t + a / 2) + 90 * sin(a)
          : 400 + 201 * sin(2 * t) + 86 * sin(twist) - (x - 600) * .19

        ctx.lineTo(x, y)
      }
      const color = ctx.createLinearGradient(0, 0, 1200, 600)
      // Цвет зависит только от номера карточки и сохраняется при повторном создании canvas.
      const hue = index ? (index * 83 + 120) % 360 : 178

      color.addColorStop(0, `hsla(${hue},98%,68%,.85)`)
      color.addColorStop(.5, `hsla(${hue + 52},98%,70%,.65)`)
      color.addColorStop(1, `hsla(${hue + 102},98%,73%,.95)`)
      ctx.strokeStyle = color
      ctx.lineWidth = 1.65
      ctx.stroke()
    }
  }, [index])

  return <canvas aria-hidden="true" ref={canvas} width="1200" height="800" />
}
