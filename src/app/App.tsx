import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import HomePage from '@/pages/home/ui/HomePage'

export default function App() {
  // Класс на корневом элементе переключает CSS-переменные темы для всей страницы.
  const [light, setLight] = useState(false)

  return <div className={light ? 'light' : ''} id="top">
    <HomePage light={light} onToggleTheme={() => setLight(value => !value)} />
    <a className="up" href="#top" aria-label="Наверх"><ArrowUp /></a>
  </div>
}
