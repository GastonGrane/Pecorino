import { useRef, useEffect, useState } from 'react'
import './LocalGallery.css'

/**
 * FOTOS DEL LOCAL - EDITAR AQUÍ PARA AGREGAR/QUITAR FOTOS
 * 
 * Poner las fotos en public/images/local/
 */
const localPhotos = [
  { id: 1, src: '/images/local/local1.jpg', alt: 'Interior del local' },
  { id: 2, src: '/images/local/local2.jpg', alt: 'Área de mesas' },
  { id: 3, src: '/images/local/local3.jpg', alt: 'Barra' },
  { id: 4, src: '/images/local/local4.jpg', alt: 'Decoración' },
  { id: 5, src: '/images/local/local5.jpg', alt: 'Entrada' },
  { id: 6, src: '/images/local/local6.jpg', alt: 'Terraza' },
]

const LocalGallery = () => {
  const galleryRef = useRef(null)
  const isDraggingRef = useRef(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Duplicar fotos para efecto infinito
  const duplicatedPhotos = [...localPhotos, ...localPhotos, ...localPhotos]

  // Auto-scroll
  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    let animationId
    const scrollSpeed = 0.5 // Velocidad moderada

    const autoScroll = () => {
      if (!isDraggingRef.current && gallery) {
        gallery.scrollLeft += scrollSpeed
        
        const maxScroll = gallery.scrollWidth / 3
        if (gallery.scrollLeft >= maxScroll * 2) {
          gallery.scrollLeft = maxScroll
        }
        if (gallery.scrollLeft <= 0) {
          gallery.scrollLeft = maxScroll
        }
      }
      animationId = requestAnimationFrame(autoScroll)
    }

    gallery.scrollLeft = gallery.scrollWidth / 3
    animationId = requestAnimationFrame(autoScroll)

    return () => cancelAnimationFrame(animationId)
  }, [])

  // Manejo del drag
  const handleMouseDown = (e) => {
    isDraggingRef.current = true
    setStartX(e.pageX - galleryRef.current.offsetLeft)
    setScrollLeft(galleryRef.current.scrollLeft)
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return
    e.preventDefault()
    const x = e.pageX - galleryRef.current.offsetLeft
    const walk = (x - startX) * 2
    galleryRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseLeave = () => {
    isDraggingRef.current = false
  }

  // Touch events - sin preventDefault para evitar warnings
  const handleTouchStart = (e) => {
    isDraggingRef.current = true
    setStartX(e.touches[0].pageX - galleryRef.current.offsetLeft)
    setScrollLeft(galleryRef.current.scrollLeft)
  }

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return
    // No usar preventDefault en touch events (passive listeners)
    const x = e.touches[0].pageX - galleryRef.current.offsetLeft
    const walk = (x - startX) * 2
    galleryRef.current.scrollLeft = scrollLeft - walk
  }

  const handleTouchEnd = () => {
    isDraggingRef.current = false
  }

  return (
    <section id="local" className="local-gallery-section">
      <div className="container">
        <h2 className="section-title">Nuestro Local</h2>
        <p className="gallery-subtitle">
          Un espacio pensado para que disfrutes de buena comida en un ambiente acogedor
        </p>
      </div>

      <div 
        className="gallery-carousel"
        ref={galleryRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="gallery-track">
          {duplicatedPhotos.map((photo, index) => (
            <div key={`${photo.id}-${index}`} className="gallery-item">
              <img src={photo.src} alt={photo.alt} />
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-navigation">
        <button 
          className="gallery-nav-btn"
          onClick={() => galleryRef.current.scrollLeft -= 420}
        >
          ←
        </button>
        <button 
          className="gallery-nav-btn"
          onClick={() => galleryRef.current.scrollLeft += 420}
        >
          →
        </button>
      </div>
    </section>
  )
}

export default LocalGallery
