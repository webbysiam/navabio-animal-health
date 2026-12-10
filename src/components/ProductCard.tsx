import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { ArrowRightIcon, ProductPackshotSvg } from './Icons'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="spotlight-card">
      <div className="packshot-stage">
        <span className="stage-pill">{product.subcategory}</span>
        <ProductPackshotSvg
          name={product.name}
          formulationType={product.formulationType}
          accentColor={product.accentColor}
        />
      </div>

      <div className="spotlight-body">
        <div>
          <h3>{product.name}</h3>
          <p>{product.tagline}</p>
        </div>

        <Link to={`/product/${product.id}`} className="green-link">
          <span>View Details</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </article>
  )
}
