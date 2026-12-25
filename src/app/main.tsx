import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/global.pcss'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Не найден корневой элемент #root')
}

createRoot(root).render(<App />)
