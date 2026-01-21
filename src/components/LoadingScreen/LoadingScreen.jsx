import { useState, useEffect } from 'react'
import './LoadingScreen.css'

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1.5
      })
    }, 40)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="logo-container">
          {/* Logo completo de fondo (semi-transparente) */}
          <img 
            src="src\logos\logocarga.png" 
            alt="Pecorino Logo" 
            className="logo-outline"
          />
          {/* Logo que se va llenando de abajo hacia arriba */}
          <div 
            className="logo-fill-container"
            style={{ 
              clipPath: `inset(${100 - progress}% 0 0 0)`,
              WebkitClipPath: `inset(${100 - progress}% 0 0 0)`
            }}
          >
            <img 
              src="src\logos\logocarga.png" 
              alt="Pecorino Logo" 
              className="logo-filled"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
