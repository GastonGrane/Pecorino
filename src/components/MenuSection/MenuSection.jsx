import { useRef, useEffect, useState } from 'react'
import './MenuSection.css'
import MenuCard from '../MenuCard/MenuCard'

const menusData = [
  { id: 1, image: '/images/menus/menu1.jpg', title: 'Menú 1', ingredients: { left: ['Entrada', 'Plato'], right: ['Postre', 'Bebida'] }, price: '350' },
  { id: 2, image: '/images/menus/menu2.jpg', title: 'Menú 2', ingredients: { left: ['Sopa', 'Pan'], right: ['Pasta', 'Café'] }, price: '420' },
  { id: 3, image: '/images/menus/menu3.jpg', title: 'Menú 3', ingredients: { left: ['Ensalada', 'Focaccia'], right: ['Risotto', 'Tiramisú'] }, price: '480' },
  { id: 4, image: '/images/menus/menu4.jpg', title: 'Menú 4', ingredients: { left: ['Tomate', 'Pan'], right: ['Carne', 'Postre'] }, price: '550' },
  { id: 5, image: '/images/menus/menu5.jpg', title: 'Menú 5', ingredients: { left: ['Hummus', 'Ensalada'], right: ['Pasta', 'Té'] }, price: '380' },
  { id: 6, image: '/images/menus/menu6.jpg', title: 'Menú 6', ingredients: { left: ['Bruschetta', 'Sopa'], right: ['Pizza', 'Helado'] }, price: '400' },
  { id: 7, image: '/images/menus/menu7.jpg', title: 'Menú 7', ingredients: { left: ['Gazpacho', 'Pan', 'Tomate'], right: ['Paella', 'Flan'] }, price: '500' }
]

const MenuSection = () => {
  const carouselRef = useRef(null)
  const isDraggingRef = useRef(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Triplicar menús para efecto infinito
  const duplicatedMenus = [...menusData, ...menusData, ...menusData]

  // Auto-scroll
  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    let animationId
    const scrollSpeed = 0.5 // Velocidad moderada

    const autoScroll = () => {
      if (!isDraggingRef.current && carousel) {
        carousel.scrollLeft += scrollSpeed
        
        const maxScroll = carousel.scrollWidth / 3
        if (carousel.scrollLeft >= maxScroll * 2) {
          carousel.scrollLeft = maxScroll
        }
        if (carousel.scrollLeft <= 0) {
          carousel.scrollLeft = maxScroll
        }
      }
      animationId = requestAnimationFrame(autoScroll)
    }

    carousel.scrollLeft = carousel.scrollWidth / 3
    animationId = requestAnimationFrame(autoScroll)

    return () => cancelAnimationFrame(animationId)
  }, [])

  // Manejo del drag
  const handleMouseDown = (e) => {
    isDraggingRef.current = true
    setStartX(e.pageX - carouselRef.current.offsetLeft)
    setScrollLeft(carouselRef.current.scrollLeft)
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return
    e.preventDefault()
    const x = e.pageX - carouselRef.current.offsetLeft
    const walk = (x - startX) * 2
    carouselRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseLeave = () => {
    isDraggingRef.current = false
  }

  // Touch events - sin preventDefault para evitar warnings
  const handleTouchStart = (e) => {
    isDraggingRef.current = true
    setStartX(e.touches[0].pageX - carouselRef.current.offsetLeft)
    setScrollLeft(carouselRef.current.scrollLeft)
  }

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return
    // No usar preventDefault en touch events (passive listeners)
    const x = e.touches[0].pageX - carouselRef.current.offsetLeft
    const walk = (x - startX) * 2
    carouselRef.current.scrollLeft = scrollLeft - walk
  }

  const handleTouchEnd = () => {
    isDraggingRef.current = false
  }

  return (
    <section id="menus" className="menu-section">
      <div className="container">
        <h2 className="section-title">Nuestros Menús</h2>
        <p className="menu-section-subtitle">
          Descubre nuestras opciones de lunch, preparadas con ingredientes frescos cada día
        </p>
      </div>
      
      <div 
        className="menu-carousel"
        ref={carouselRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {duplicatedMenus.map((menu, index) => (
          <div key={`${menu.id}-${index}`} className="menu-card-wrapper">
            <MenuCard
              image={menu.image}
              title={menu.title}
              ingredients={menu.ingredients}
              price={menu.price}
            />
          </div>
        ))}
      </div>

      <div className="menu-navigation">
        <button 
          className="menu-nav-btn"
          onClick={() => carouselRef.current.scrollLeft -= 370}
        >
          ←
        </button>
        <button 
          className="menu-nav-btn"
          onClick={() => carouselRef.current.scrollLeft += 370}
        >
          →
        </button>
      </div>
    </section>
  )
}

export default MenuSection