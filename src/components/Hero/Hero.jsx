import './Hero.css'

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section id="inicio" className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">Bienvenidos a Pecorino</h1>
                <p className="hero-subtitle">
                    Descubre el auténtico sabor de nuestra cocina artesanal
                </p>
                <div className="hero-buttons">
                    <button
                        className="hero-btn hero-btn-secondary"
                        onClick={() => scrollToSection('menus')}
                    >
                        Lunch
                    </button>
                    <button
                        className="hero-btn hero-btn-primary"
                        onClick={() => scrollToSection('local')}
                    >
                        Conoce Nuestro Lugar
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Hero
