import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons'
import { ARTICLES } from '../data/company'
import { SECTOR_IMAGES } from '../data/images'

export function ArticleDetailPage() {
  const { articleId } = useParams<{ articleId: string }>()
  const article = ARTICLES.find((item) => item.id === articleId) ?? ARTICLES[0]

  const sceneSpecies =
    article.category === 'Poultry'
      ? 'poultry'
      : article.category === 'Cattle'
        ? 'cattle'
        : 'aquaculture'

  const relatedArticles = ARTICLES.filter((item) => item.id !== article.id)

  return (
    <>
      <section className="subpage-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/insights">Veterinary Insights</Link>
            <span>/</span>
            <span>{article.category}</span>
          </nav>

          <span className="eyebrow-pill">
            {article.category} · {article.date} · {article.readTime}
          </span>
          <h1 style={{ maxWidth: '24ch' }}>{article.title}</h1>
          <p>{article.excerpt}</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div
            style={{
              borderRadius: '18px',
              overflow: 'hidden',
              marginBottom: '2rem',
              aspectRatio: '16 / 9',
              boxShadow: '0 14px 32px rgba(17, 24, 39, 0.08)',
            }}
          >
            <img
              src={SECTOR_IMAGES[sceneSpecies]}
              alt={article.title}
              className="cover-img"
            />
          </div>

          <div style={{ display: 'grid', gap: '1.2rem', fontSize: '1.05rem', color: 'var(--ink-700)' }}>
            {article.content.map((paragraph) => (
              <p key={paragraph} style={{ marginBottom: 0, lineHeight: 1.75 }}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="summary-callout" style={{ marginTop: '2rem' }}>
            <strong style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--brand-green)' }}>
              Field Advisory Note
            </strong>
            <p style={{ marginBottom: 0, fontSize: '0.95rem' }}>
              For tailored seasonal protocols or pack-size recommendations for your{' '}
              {article.category.toLowerCase()} operation, connect with our regional veterinary
              advisory desk.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginTop: '2.25rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <Link to="/insights" className="green-link">
              <ArrowLeftIcon />
              <span>Back to Veterinary Insights</span>
            </Link>

            <Link to="/contact" className="btn-pill-cta">
              <span>Ask a Veterinary Advisor</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-gray">
        <div className="container">
          <div className="section-head-split" style={{ marginBottom: '1.75rem' }}>
            <h2 className="section-h2" style={{ marginBottom: 0 }}>
              More Veterinary Insights
            </h2>
            <Link to="/insights" className="green-link">
              <span>All Articles</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
            {relatedArticles.map((item) => {
              const itemSpecies =
                item.category === 'Poultry'
                  ? 'poultry'
                  : item.category === 'Cattle'
                    ? 'cattle'
                    : 'aquaculture'

              return (
                <article key={item.id} className="article-card">
                  <div className="article-cover">
                    <img
                      src={SECTOR_IMAGES[itemSpecies]}
                      alt={item.title}
                      className="cover-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="article-body">
                    <div>
                      <div className="article-meta">
                        <span className="article-tag">{item.category}</span>
                        <span>{item.date}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.excerpt}</p>
                    </div>
                    <Link to={`/insights/${item.id}`} className="green-link">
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
    </>
  )
}
