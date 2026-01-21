import './Logo.css'

/**
 * Componente Logo de Pecorino
 * 
 * Variantes disponibles (puedes cambiar entre ellas según el PDF):
 * - "full": Logo completo con icono y texto
 * - "icon": Solo el icono (queso/rueda)
 * - "text": Solo el texto "Pecorino"
 * 
 * Props:
 * - variant: "full" | "icon" | "text"
 * - className: clases adicionales
 * - color: color del logo (por defecto usa --primary-color)
 */

const Logo = ({ variant = "full", className = "", color }) => {
  const logoColor = color || 'var(--primary-color)'
  
  // Icono del logo (representa un queso/rueda de queso pecorino)
  const LogoIcon = () => (
    <svg 
      viewBox="0 0 100 100" 
      className="logo-icon"
      fill={logoColor}
    >
      {/* Círculo principal - Rueda de queso */}
      <circle cx="50" cy="50" r="45" fill="none" stroke={logoColor} strokeWidth="3"/>
      
      {/* Detalles internos del queso */}
      <circle cx="35" cy="35" r="8" fill={logoColor} opacity="0.3"/>
      <circle cx="60" cy="30" r="5" fill={logoColor} opacity="0.3"/>
      <circle cx="70" cy="55" r="7" fill={logoColor} opacity="0.3"/>
      <circle cx="40" cy="60" r="6" fill={logoColor} opacity="0.3"/>
      <circle cx="55" cy="70" r="4" fill={logoColor} opacity="0.3"/>
      
      {/* Letra P estilizada en el centro */}
      <text 
        x="50" 
        y="58" 
        textAnchor="middle" 
        fontSize="40" 
        fontFamily="'Playfair Display', serif"
        fontWeight="700"
        fill={logoColor}
      >
        P
      </text>
    </svg>
  )

  // Texto del logo
  const LogoText = () => (
    <span className="logo-text" style={{ color: logoColor }}>
      Pecorino
    </span>
  )

  return (
    <div className={`logo ${className}`}>
      {(variant === "full" || variant === "icon") && <LogoIcon />}
      {(variant === "full" || variant === "text") && <LogoText />}
    </div>
  )
}

export default Logo
