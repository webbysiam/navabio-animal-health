import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRightIcon, SearchIcon } from '../components/Icons'
import { PortfolioBento } from '../components/PortfolioBento'
import { ProductCard } from '../components/ProductCard'
import { SPECIES_CATEGORIES } from '../data/categories'
import { SECTOR_IMAGES } from '../data/images'
import { PRODUCTS } from '../data/products'
import type { SpeciesCategory } from '../types'

function isValidSpecies(value: string | undefined): value is SpeciesCategory {
  return value === 'poultry' || value === 'cattle' || value === 'aquaculture'
}

export function ProductsPage() {
  const { species } = useParams<{ species?: string }>()
  const activeSpecies = isValidSpecies(species) ? species : null
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all')

  const categoryInfo = activeSpecies
    ? SPECIES_CATEGORIES.find((cat) => cat.id === activeSpecies)
    : null

  const speciesProducts = useMemo(() => {
    if (!activeSpecies) return PRODUCTS
    return PRODUCTS.filter((p) => p.species === activeSpecies)
  }, [activeSpecies])

  const subcategories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of speciesProducts) {
      counts.set(p.subcategory, (counts.get(p.subcategory) ?? 0) + 1)
    }
    return Array.from(counts.entries())
  }, [speciesProducts])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return speciesProducts.filter((p) => {
      if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) return false
      if (!query) return true
      return (
        p.name.toLowerCase().includes(query) ||
        p.tagline.toLowerCase().includes(query) ||
        p.activeProfile.toLowerCase().includes(query)
      )
    })
  }, [speciesProducts, selectedSubcategory, searchQuery])

  const otherCategories = SPECIES_CATEGORIES.filter((cat) => cat.id !== activeSpecies)

  return (
    <>
      <section
        className="subpage-hero"
        style={
          activeSpecies
            ? {
                position: 'relative',
                overflow: 'hidden',
              }
            : undefined
        }
      >
        {activeSpecies && (
          <>
            <img
              src={SECTOR_IMAGES[activeSpecies]}
              alt=""
              aria-hidden="true"
              className="cover-img"
              style={{
                position: 'absolute',
                inset: 0,
                opacity: 0.28,
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(17,24,39,0.92) 0%, rgba(17,24,39,0.7) 100%)',
              }}
            />
          </>
        )}
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/products">Products</Link>
            {categoryInfo && (
              <>
                <span>/</span>
                <span>{categoryInfo.name}</span>
              </>
            )}
          </nav>

          <span className="eyebrow-pill">
            {categoryInfo ? categoryInfo.productCountLabel : `${PRODUCTS.length} Formulations`}
          </span>
          <h1>{categoryInfo ? categoryInfo.name : 'Our Product Portfolios'}</h1>
          <p>
            {categoryInfo
              ? categoryInfo.summary
              : 'Explore veterinary nutritional, probiotic, and pond-health formulations across Poultry, Cattle, and Aquaculture.'}
          </p>
        </div>
      </section>

      {!activeSpecies && (
        <section className="section-light" style={{ paddingBottom: 0 }}>
          <div className="container">
            <PortfolioBento />
          </div>
        </section>
      )}

      <section className="section-gray">
        <div className="container">
          <div className="catalog-layout">
            <aside className="filter-sidebar" aria-label="Filter products">
              <h2>Filter products</h2>

              <div style={{ position: 'relative' }}>
                <label htmlFor="catalog-search" className="sr-only">
                  Search products
                </label>
                <span
                  style={{
                    position: 'absolute',
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--ink-500)',
                    pointerEvents: 'none',
                    display: 'inline-flex',
                  }}
                >
                  <SearchIcon />
                </span>
                <input
                  id="catalog-search"
                  type="search"
                  className="input"
                  style={{ paddingLeft: '2.25rem' }}
                  placeholder="Search formulations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <ul className="filter-list">
                <li>
                  <button
                    type="button"
                    className={`filter-list-btn ${selectedSubcategory === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedSubcategory('all')}
                  >
                    <span>All Categories</span>
                    <span>{speciesProducts.length}</span>
                  </button>
                </li>
                {subcategories.map(([sub, count]) => (
                  <li key={sub}>
                    <button
                      type="button"
                      className={`filter-list-btn ${selectedSubcategory === sub ? 'active' : ''}`}
                      onClick={() => setSelectedSubcategory(sub)}
                    >
                      <span>{sub}</span>
                      <span>{count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <div>
              {filteredProducts.length === 0 ? (
                <div className="white-card-light" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
                  <h3>No matching formulations found</h3>
                  <p style={{ color: 'var(--ink-600)' }}>
                    Try clearing your search term or selecting All Categories.
                  </p>
                  <button
                    type="button"
                    className="btn-pill-cta"
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedSubcategory('all')
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="product-grid-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {activeSpecies && (
        <section className="section-light">
          <div className="container">
            <div className="section-head-split" style={{ marginBottom: '1.75rem' }}>
              <h2 className="section-h2" style={{ marginBottom: 0 }}>
                Explore Other Sectors
              </h2>
              <Link to="/products" className="green-link">
                <span>View All Products</span>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              {otherCategories.map((cat) => (
                <Link key={cat.id} to={`/products/${cat.id}`} className="numbered-card">
                  <span className="eyebrow-pill">{cat.productCountLabel}</span>
                  <h3>{cat.name}</h3>
                  <p style={{ marginBottom: '1rem' }}>{cat.summary}</p>
                  <span className="green-link">
                    <span>Browse {cat.name}</span>
                    <ArrowRightIcon />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
