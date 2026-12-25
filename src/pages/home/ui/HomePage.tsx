import Header from './components/Header'
import Hero from './components/Hero'
import Feed from './components/Feed'

interface HomePageProps {
  light: boolean
  onToggleTheme: () => void
}

export default function HomePage({ light, onToggleTheme }: HomePageProps) {
  return <>
    <Header light={light} onToggleTheme={onToggleTheme} />
    <main>
      <Hero />
      <Feed />
    </main>
  </>
}
