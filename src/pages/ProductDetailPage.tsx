import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRightIcon, ProductPackshotSvg } from '../components/Icons'
import { ProductCard } from '../components/ProductCard'
import { PRODUCTS } from '../data/products'

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>()
  const [thumbView, setThumbView] = useState<'front' | 'pack'>('front')

  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0]
  const relatedProducts = PRODUCTS.filter(
    (p) => p.species === product.species && p.id !== product.id,
  ).slice(0, 4)

  const speciesLabel =
    product.species === 'cattle'
      ? 'Cattle & Livestock'
      : product.species === 'poultry'
        ? 'Poultry'
        : 'Aquaculture'

  return (
    <>
      <section className="subpage-hero" style={{ paddingBottom: '2.75rem' }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/products">Products</Link>
            <span>/</span>
            <Link to={`/products/${product.species}`}>{speciesLabel}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <span className="eyebrow-pill">{product.subcategory}</span>
          <h1>{product.name}</h1>
          <p>{product.tagline}</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="detail-layout">
            <div>
              <div className="detail-gallery-stage">
                <div style={{ transform: thumbView === 'front' ? 'scale(1.45)' : 'scale(1.25) rotate(-4deg)', transition: 'transform 0.2s ease' }}>
                  <ProductPackshotSvg
                    name={product.name}
                    formulationType={product.formulationType}
                    accentColor={product.accentColor}
                  />
                </div>
              </div>

              <div className="detail-thumbs" role="group" aria-label="Product views">
                <button
                  type="button"
                  className={`detail-thumb-btn ${thumbView === 'front' ? 'active' : ''}`}
                  onClick={() => setThumbView('front')}
                >
                  1
                </button>
                <button
                  type="button"
                  className={`detail-thumb-btn ${thumbView === 'pack' ? 'active' : ''}`}
                  onClick={() => setThumbView('pack')}
                >
                  2
                </button>
              </div>
            </div>

            <div>
              <span className="eyebrow-pill">
                {speciesLabel} · {product.formulationType}
              </span>
              <h2 style={{ fontSize: '2rem', color: 'var(--ink-900)', marginBottom: '0.5rem' }}>
                {product.name}
              </h2>

              <div className="summary-callout">
                <p style={{ marginBottom: 0 }}>{product.overview}</p>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
                Specifications
              </h3>
              <table className="spec-table">
                <tbody>
                  <tr>
                    <th scope="row">Category</th>
                    <td>{product.subcategory}</td>
                  </tr>
                  <tr>
                    <th scope="row">Composition</th>
                    <td>{product.activeProfile}</td>
                  </tr>
                  <tr>
                    <th scope="row">Administration</th>
                    <td>{product.administrationNote}</td>
                  </tr>
                  <tr>
                    <th scope="row">Directions for Use</th>
                    <td>{product.directionsNote}</td>
                  </tr>
                  <tr>
                    <th scope="row">Storage</th>
                    <td>{product.storageNote}</td>
                  </tr>
                  <tr>
                    <th scope="row">Pack Size</th>
                    <td>{product.packSizes.join(' · ')}</td>
                  </tr>
                  <tr>
                    <th scope="row">Key Benefits</th>
                    <td>
                      <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                        {product.keyBenefits.map((benefit) => (
                          <li key={benefit}>{benefit}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.75rem', alignItems: 'center' }}>
                <Link to="/contact" className="btn-pill-cta">
                  <span>Questions? Contact Support</span>
                  <ArrowRightIcon />
                </Link>
                <Link to={`/products/${product.species}`} className="green-link">
                  <span>Back to {speciesLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gray">
        <div className="container">
          <div className="section-head-split" style={{ marginBottom: '1.75rem' }}>
            <h2 className="section-h2" style={{ marginBottom: 0 }}>
              Related {speciesLabel} Formulations
            </h2>
            <Link to={`/products/${product.species}`} className="green-link">
              <span>View All</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="product-grid-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
