import { ArrowDown } from 'lucide-react'
import Ribbon from '@/shared/ui/Ribbon'
import './hero.pcss'

export default function Hero() {
  return <section className="hero">
    <div>
      <h1>Бесконечная<br /><em>прокрутка</em></h1>
      <p>Листайте галерею абстрактной графики. Новые работы появляются автоматически.</p>
      <a href="#feed">К ленте <ArrowDown size={19} /></a>
    </div>
    <Ribbon />
  </section>
}
