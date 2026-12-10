import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ContactSection } from '../components/ContactSection'
import { ArrowLeftIcon, ArrowRightIcon, FeatureIcon } from '../components/Icons'
import { PortfolioBento } from '../components/PortfolioBento'
import { ProductCard } from '../components/ProductCard'
import {
  ARTICLES,
  HERO_SLIDES,
  PARTNER_LOGOS,
  SERVICES_ITEMS,
  WHY_CHOOSE_ITEMS,
} from '../data/company'
import { SECTOR_IMAGES } from '../data/images'
import { PRODUCTS } from '../data/products'
import { useReveal } from '../hooks/useReveal'

function Reveal({ children }: { children: ReactNode }) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal-block ${visible ? 'is-visible' : ''}`}>
      {children}
    </div>
  )
}

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0)
  const [spotlightStart, setSpotlightStart] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [])

  const currentSlide = HERO_SLIDES[slideIdx]

  const spotlightProducts = Array.from({ length: 4 }, (_, offset) => {
    const index = (spotlightStart + offset) % PRODUCTS.length
    return PRODUCTS[index]
  })

  const nextSpotlight = () => {
    setSpotlightStart((prev) => (prev + 1) % PRODUCTS.length)
  }

  const prevSpotlight = () => {
    setSpotlightStart((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length)
  }

  return (
    <>
      {/* 1. Full-Viewport Hero Carousel */}
      <section className="hero-carousel" aria-label="Featured animal health sectors">
        <div className="hero-bg-layer">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`hero-slide-layer ${idx === slideIdx ? 'active' : ''}`}
            >
              <img
                src={SECTOR_IMAGES[slide.species]}
                alt={slide.title}
                className="cover-img"
              />
            </div>
          ))}
        </div>
        <div className="hero-scrim" />

        <div key={currentSlide.id} className="container hero-content hero-content-animate">
          <div className="hero-glass-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{currentSlide.badge}</span>
          </div>
          <h1>{currentSlide.title}</h1>
          <p className="hero-subtitle">{currentSlide.subtitle}</p>

          <div className="hero-actions">
            <Link to={currentSlide.ctaTo} className="btn-pill-cta">
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRightIcon />
            </Link>
            <Link to="/contact" className="btn-pill-outline">
              Get in Touch
            </Link>
          </div>
        </div>

        <button
          type="button"
          className="hero-arrow prev"
          aria-label="Previous slide"
          onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        >
          <ArrowLeftIcon />
        </button>

        <button
          type="button"
          className="hero-arrow next"
          aria-label="Next slide"
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
        >
          <ArrowRightIcon />
        </button>

        <div className="hero-dots" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={slideIdx === idx}
              aria-label={`Show ${slide.title}`}
              className={`hero-dot ${slideIdx === idx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>

        <div className="hero-scroll-hint" aria-hidden="true">
          <span>SCROLL</span>
          <span className="scroll-line" />
        </div>
      </section>

      {/* 2. Why Choose Us */}
      <section className="section-gray">
        <Reveal>
          <div className="container">
            <div className="section-head-center">
              <span className="eyebrow-pill">Why Choose Us</span>
              <h2 className="section-h2">Why Choose NavaBio Animal Health?</h2>
              <p className="section-lead">
                Dedicated to consistent, farm-ready veterinary nutrition and pond care across
                Bangladesh.
              </p>
            </div>

            <div className="grid-4">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <article key={item.index} className="numbered-card">
                  <div className="numbered-card-top">
                    <div className="icon-square">
                      <FeatureIcon index={item.index} />
                    </div>
                    <span className="index-num">{item.index}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Our Services */}
      <section className="section-light">
        <Reveal>
          <div className="container">
            <div className="section-head-center">
              <span className="eyebrow-pill">Comprehensive solutions for animal health</span>
              <h2 className="section-h2">Our Services</h2>
              <p className="section-lead">
                Integrated nutritional, probiotic, and field-advisory support for commercial farms.
              </p>
            </div>

            <div className="grid-3">
              {SERVICES_ITEMS.map((item) => (
                <article key={item.index} className="numbered-card">
                  <div className="numbered-card-top">
                    <div className="icon-square">
                      <FeatureIcon index={item.index} />
                    </div>
                    <span className="index-num">{item.index}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Our Portfolios (Asymmetric Bento Grid) */}
      <section className="section-light" style={{ paddingTop: 0 }}>
        <Reveal>
          <div className="container">
            <div className="section-head-center">
              <span className="eyebrow-pill">Our Solutions</span>
              <h2 className="section-h2">Our Portfolios</h2>
              <p className="section-lead">
                Species-focused product lines built around Poultry, Cattle, and Aquaculture.
              </p>
            </div>

            <PortfolioBento />
          </div>
        </Reveal>
      </section>

      {/* 5. Trusted Collaborations */}
      <section className="section-gray" style={{ paddingBlock: '4rem' }}>
        <Reveal>
          <div className="container">
            <div className="section-head-center" style={{ marginBottom: '2.25rem' }}>
              <span className="eyebrow-pill">Our Partners</span>
              <h2 className="section-h2">Trusted Collaborations</h2>
            </div>

            <div className="marquee-track">
              {PARTNER_LOGOS.map((partner) => (
                <div key={partner.name} className="partner-card">
                  <span className="partner-name">{partner.name}</span>
                  <span className="partner-scope">{partner.scope}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Product Spotlight */}
      <section className="section-light">
        <Reveal>
          <div className="container">
            <div className="section-head-split">
              <div>
                <span className="eyebrow-pill">Featured</span>
                <h2 className="section-h2" style={{ marginBottom: 0 }}>
                  Product Spotlight
                </h2>
              </div>

              <div className="spotlight-controls">
                <button
                  type="button"
                  className="circle-btn"
                  aria-label="Previous featured products"
                  onClick={prevSpotlight}
                >
                  <ArrowLeftIcon />
                </button>
                <button
                  type="button"
                  className="circle-btn"
                  aria-label="Next featured products"
                  onClick={nextSpotlight}
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            <div className="product-grid-4">
              {spotlightProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Veterinary Insights */}
      <section className="section-gray">
        <Reveal>
          <div className="container">
            <div className="section-head-split">
              <div>
                <span className="eyebrow-pill">Resources</span>
                <h2 className="section-h2" style={{ marginBottom: 0 }}>
                  Veterinary Insights
                </h2>
              </div>

              <Link to="/insights" className="green-link">
                <span>View All Articles</span>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="grid-3">
              {ARTICLES.map((article) => {
                const sceneSpecies =
                  article.category === 'Poultry'
                    ? 'poultry'
                    : article.category === 'Cattle'
                      ? 'cattle'
                      : 'aquaculture'

                return (
                  <article key={article.id} className="article-card">
                    <div className="article-cover">
                      <img
                        src={SECTOR_IMAGES[sceneSpecies]}
                        alt={article.title}
                        className="cover-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="article-body">
                      <div>
                        <div className="article-meta">
                          <span className="article-tag">{article.category}</span>
                          <span>{article.date}</span>
                        </div>
                        <h3>{article.title}</h3>
                        <p>{article.excerpt}</p>
                      </div>
                      <Link to={`/insights/${article.id}`} className="green-link">
                        <span>Read More</span>
                        <ArrowRightIcon />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. Get in Touch */}
      <ContactSection />
    </>
  )
}
