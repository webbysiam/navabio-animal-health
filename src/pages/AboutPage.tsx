import { Link } from 'react-router-dom'
import { ArrowRightIcon, FeatureIcon } from '../components/Icons'
import { REGIONAL_HUBS, WHY_CHOOSE_ITEMS } from '../data/company'

export function AboutPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow-pill">About NavaBio Animal Health</span>
          <h1>Quality. Expertise. Nationwide Presence.</h1>
          <p>
            Delivering practical veterinary nutritional and pond-care formulations tailored to
            Bangladesh’s commercial poultry, dairy, and aquaculture producers.
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            <article className="white-card-light">
              <span className="eyebrow-pill">Our Mission</span>
              <h2 style={{ fontSize: '1.45rem', color: 'var(--ink-900)', marginBottom: '0.6rem' }}>
                Practical science for every farm
              </h2>
              <p style={{ color: 'var(--ink-600)', marginBottom: 0 }}>
                To equip poultry integrators, cattle farmers, and fish culturists with dependable,
                easy-to-administer nutritional and biosecurity formulations that support steady
                productivity across changing seasons.
              </p>
            </article>

            <article className="white-card-light">
              <span className="eyebrow-pill">Our Vision</span>
              <h2 style={{ fontSize: '1.45rem', color: 'var(--ink-900)', marginBottom: '0.6rem' }}>
                Resilient animal protein systems
              </h2>
              <p style={{ color: 'var(--ink-600)', marginBottom: 0 }}>
                To be a trusted partner in sustainable livestock and aquaculture production by
                pairing clean formulation standards with responsive regional veterinary advisory.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-gray">
        <div className="container">
          <div className="section-head-center">
            <span className="eyebrow-pill">Core Pillars</span>
            <h2 className="section-h2">Why NavaBio Animal Health</h2>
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
      </section>

      <section className="section-light">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="eyebrow-pill">Distribution Network</span>
              <h2 className="section-h2" style={{ marginBottom: 0 }}>
                Regional Advisory Hubs
              </h2>
            </div>
            <Link to="/contact" className="green-link">
              <span>Connect with a Hub</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="grid-4">
            {REGIONAL_HUBS.map((hub) => (
              <article key={hub.city} className="numbered-card">
                <span className="eyebrow-pill">{hub.region}</span>
                <h3>{hub.city}</h3>
                <p>{hub.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
