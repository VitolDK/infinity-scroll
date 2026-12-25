import { Sun, Moon } from 'lucide-react'

interface ThemeToggleProps {
  light: boolean
  onToggle: () => void
}

export default function ThemeToggle({ light, onToggle }: ThemeToggleProps) {
  return <button aria-label="Сменить тему" onClick={onToggle}>
    {light ? <Moon /> : <Sun />}
  </button>
}
