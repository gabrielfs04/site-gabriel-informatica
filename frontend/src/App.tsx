import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { LocalBusinessJsonLd } from './components/LocalBusinessJsonLd'
import { Home } from './pages/Home'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <LocalBusinessJsonLd />
      <Header />
      <main className="flex-1">
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App
