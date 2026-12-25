import { Infinity as Logo } from 'lucide-react'
import { ThemeToggle } from '@/features/toggle-theme'
import './header.pcss'

interface HeaderProps {
  light: boolean
  onToggleTheme: () => void
}

export default function Header({ light, onToggleTheme }: HeaderProps) {
  return <header>
    <strong><Logo size={38} color="#857aff" />Infinity Scroll</strong>
    <ThemeToggle light={light} onToggle={onToggleTheme} />
  </header>
}
