import './Footer.css'

/**
 * INFORMACIÓN DE CONTACTO - EDITAR AQUÍ
 */
const contactInfo = {
  // Dirección del local
  address: 'Bv. España 2571, 11300 Montevideo, Departamento de Montevideo, Uruguay',
  
  // Teléfonos
  phones: ['27055302', '+598 ...'],
  
  // Email
  email: 'infopecorino@gmail.com',
  
  // Horarios
  schedule: {
    weekdays: 'Lunes a Viernes: 08:30 - 19:00',
    weekends: 'Sábados: 11:00 - 16:00'
  },
  
  // Redes sociales
  socialMedia: {
    instagram: 'https://www.instagram.com/pecorino.uy/',
    whatsapp: 'https://wa.me/59899123456'
  },
  
  // Coordenadas para Google Maps (cambiar por las reales)
  // Para obtener las coordenadas: ir a Google Maps, buscar tu local, 
  // click derecho -> "¿Qué hay aquí?" -> copiar coordenadas
  mapCoordinates: {
    lat: -34.9011, // Latitud
    lng: -56.1645, // Longitud
    zoom: 5
  }
}

const Footer = () => {
  // URL del embed de Google Maps - Pecorino
  // El valor 5000 controla el zoom (más grande = más alejado)
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5000!2d-56.15840348346802!3d-34.91219761512183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f81c3ee7414c1%3A0x9be9c2c6aed883f5!2sPecorino%20-%20apto%20Celiacos!5e0!3m2!1ses-419!2suy!4v1765949890829!5m2!1ses-419!2suy"

  return (
    <footer id="contacto" className="footer">
      {/* Contenedor principal centrado */}
      <div className="footer-wrapper">
        <div className="footer-content">
          {/* Mapa a la izquierda */}
          <div className="footer-map">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Pecorino"
            />
          </div>

          {/* Lado derecho: Logo arriba centrado, Info abajo a la izquierda */}
          <div className="footer-right">
            {/* Logo centrado */}
            <div className="footer-logo">
              <img src="src\logos\LogoAbajo.png" alt="Pecorino" />
            </div>

            {/* Info alineada a la izquierda */}
            <div className="footer-info">
              <div className="footer-section">
                <h4>Ubicación</h4>
                <p>{contactInfo.address}</p>
              </div>

              <div className="footer-section">
                <h4>Horarios</h4>
                <p>{contactInfo.schedule.weekdays}</p>
                <p>{contactInfo.schedule.weekends}</p>
              </div>

              <div className="footer-section">
                <h4>Contacto</h4>
                {contactInfo.phones.map((phone, index) => (
                  <p key={index}>
                    <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
                  </p>
                ))}
                <p>
                  <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                </p>
              </div>

              <div className="footer-social">
                <h4>Síguenos</h4>
                <div className="social-links">
                  <a 
                    href={contactInfo.socialMedia.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="Instagram"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a 
                    href={contactInfo.socialMedia.whatsapp} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="WhatsApp"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Pecorino. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
