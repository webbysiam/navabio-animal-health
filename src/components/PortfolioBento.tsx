import { Link } from 'react-router-dom'
import { SPECIES_CATEGORIES } from '../data/categories'
import { SECTOR_IMAGES } from '../data/images'
import { ArrowRightIcon } from './Icons'

export function PortfolioBento() {
  const cattle = SPECIES_CATEGORIES[0]
  const poultry = SPECIES_CATEGORIES[1]
  const aqua = SPECIES_CATEGORIES[2]

  const cards = [
    { category: cattle, tall: true },
    { category: poultry, tall: false },
    { category: aqua, tall: false },
  ]

  return (
    <div className="bento-grid">
      {cards.map(({ category, tall }) => (
        <Link
          key={category.id}
          to={`/products/${category.id}`}
          className={`bento-card ${tall ? 'tall' : ''}`}
        >
          <div className="bento-bg">
            <img
              src={SECTOR_IMAGES[category.id]}
              alt={`${category.name} animal health`}
              className="cover-img"
              loading="lazy"
            />
          </div>
          <div className="bento-scrim" />
          <div className="bento-content">
            <span className="bento-count">{category.productCountLabel}</span>
            <h3>{category.name}</h3>
            <p>{category.summary}</p>
            <span className="green-link" style={{ color: '#86efac' }}>
              <span>Explore Products</span>
              <ArrowRightIcon />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
