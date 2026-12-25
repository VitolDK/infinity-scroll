import Ribbon from '@/shared/ui/Ribbon'
import { useVirtualFeed } from '@/pages/home/lib/useVirtualFeed'
import './feed.pcss'

export default function Feed() {
  const { grid, count, start, end, paddingTop, paddingBottom } = useVirtualFeed()

  return <section id="feed">
    <h2>Лента <small>{count}</small></h2>
    <div className="grid" ref={grid} style={{ paddingTop, paddingBottom }}>
      {Array.from({ length: end - start }, (_, offset) => {
        // Номер привязан к позиции во всей ленте, чтобы при возврате восстановился тот же рисунок.
        const id = start + offset + 1

        return <article key={id}>
          <Ribbon index={id} />
          <span>№ {String(id).padStart(3, '0')}</span>
        </article>
      })}
    </div>
  </section>
}
