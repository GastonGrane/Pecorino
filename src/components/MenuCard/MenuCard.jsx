import './MenuCard.css'

/**
 * Componente MenuCard - Reutilizable para mostrar cada menú
 * 
 * Props:
 * - image: URL de la imagen del menú
 * - title: Nombre del menú
 * - ingredients: Array de ingredientes dividido en dos columnas
 *   Ejemplo: { left: ['item1', 'item2'], right: ['item3', 'item4'] }
 * - price: Precio del menú (opcional)
 */

const MenuCard = ({ image, title, ingredients, price }) => {
  return (
    <div className="menu-card">
      <div className="menu-card-image">
        <img src={image} alt={title} />
      </div>
      <div className="menu-card-content">
        <h3 className="menu-card-title">{title}</h3>
        {price && <span className="menu-card-price">${price}</span>}
        <div className="menu-card-ingredients">
          <ul className="ingredients-column">
            {ingredients.left.map((item, index) => (
              <li key={`left-${index}`}>{item}</li>
            ))}
          </ul>
          <div className="ingredients-divider"></div>
          <ul className="ingredients-column">
            {ingredients.right.map((item, index) => (
              <li key={`right-${index}`}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default MenuCard
