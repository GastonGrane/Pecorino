import { useState, useEffect } from 'react'
import './App.css'
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import MenuSection from './components/MenuSection/MenuSection'
import LocalGallery from './components/LocalGallery/LocalGallery'
import Footer from './components/Footer/Footer'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular tiempo de carga (puedes ajustar el tiempo)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000) // 3 segundos de carga

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <LocalGallery />
      </main>
      <Footer />
    </div>
  )
}

export default App
