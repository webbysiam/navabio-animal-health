import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, FeatureIcon } from '../components/Icons'
import { ARTICLES } from '../data/company'
import { SECTOR_IMAGES } from '../data/images'

const QUICK_TIPS = [
  {
    index: '01',
    title: 'Clean Water-Line Hygiene',
    description:
      'Flush poultry nipple lines between flocks and keep overhead storage tanks shaded to preserve palatability.',
  },
  {
    index: '02',
    title: 'Gradual Ration Transitions',
    description:
      'Introduce new cattle concentrate or dairy mineral mixes over 5–7 days to support stable rumen fermentation.',
  },
  {
    index: '03',
    title: 'Dawn Dissolved-Oxygen Checks',
    description:
      'Monitor pond fish behavior at first light during cloudy monsoon weeks and maintain bottom-sludge hygiene.',
  },
]

export function FarmManagementPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredArticles =
    selectedCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory)

  return (
    <>
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow-pill">Knowledge Hub</span>
          <h1>Veterinary Insights</h1>
          <p>
            Practical seasonal guidance for poultry sheds, dairy herds, and commercial aquaculture
            ponds.
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="section-head-split" style={{ marginBottom: '2rem' }}>
            <div>
              <h2 className="section-h2" style={{ marginBottom: '0.25rem' }}>
                Browse by Category
              </h2>
              <p className="section-lead">Filter field guides by animal sector.</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['All', 'Poultry', 'Cattle', 'Aquaculture'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={selectedCategory === cat ? 'btn-pill-cta' : 'circle-btn'}
                  style={
                    selectedCategory === cat
                      ? undefined
                      : { width: 'auto', paddingInline: '1rem', borderRadius: '999px', fontSize: '0.86rem', fontWeight: 600 }
                  }
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filteredArticles.map((article) => {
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
                        <span>· {article.readTime}</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p>{article.excerpt}</p>
                    </div>

                    <Link to={`/insights/${article.id}`} className="green-link">
                      <span>Read Article</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-gray">
        <div className="container">
          <div className="section-head-center">
            <span className="eyebrow-pill">Field Checklist</span>
            <h2 className="section-h2">Quick Tips</h2>
          </div>

          <div className="grid-3">
            {QUICK_TIPS.map((tip) => (
              <article key={tip.index} className="numbered-card">
                <div className="numbered-card-top">
                  <div className="icon-square">
                    <FeatureIcon index={tip.index} />
                  </div>
                  <span className="index-num">{tip.index}</span>
                </div>
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
