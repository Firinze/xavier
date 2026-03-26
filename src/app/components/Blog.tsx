import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const articles = [
  {
    tag: 'Étude 2025',
    image: '/LinkedIn-Usage-mensuel-en-Flandre-Degraux-2026-scaled.webp',
    date: '23 mars 2026',
    dateIso: '2026-03-23',
    lecture: '5 min',
    title: 'LinkedIn plafonne en Flandre (étude 2025) — ce que ça change pour vous',
    id: 'article-flandre',
    delay: '',
  },
  {
    tag: 'Tendance',
    image: '/Reseaux-sociaux-la-prime-a-la-desinformation-augmente-encore-Degraux-2026.webp',
    date: '22 mars 2026',
    dateIso: '2026-03-22',
    lecture: '4 min',
    title: 'Réseaux sociaux : la prime à la désinformation augmente encore',
    id: 'article-desinformation',
    delay: ' reveal-delay-1',
  },
  {
    tag: 'B2B',
    image: '/LinkedIn-GEO-reference-source-IA-B2B-Degraux-2026.webp',
    date: '17 mars 2026',
    dateIso: '2026-03-17',
    lecture: '7 min',
    title: 'LinkedIn & GEO : devenir la source de référence des IA en B2B',
    id: 'article-geo',
    delay: ' reveal-delay-2',
  },
]

export default function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="blog-header reveal">
          <div>
            <span className="section-tag">Veille &amp; expertise</span>
            <h2 className="section-title">
              Ce que personne ne vous dit<br />sur LinkedIn
            </h2>
          </div>
          <Link href="#" className="btn-secondary" id="blog-voir-tous">
            Tous les articles
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="blog-grid">
          {articles.map((article) => (
            <article
              key={article.id}
              className={`article-card reveal${article.delay}`}
            >
              <div className="article-img">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="article-tag">{article.tag}</span>
              </div>
              <div className="article-body">
                <div className="article-meta">
                  <time dateTime={article.dateIso}>{article.date}</time>
                  <span className="article-meta-dot" aria-hidden="true" />
                  {article.lecture}
                </div>
                <h3 className="article-title">{article.title}</h3>
                <Link href="#" className="article-link" id={article.id}>
                  Lire l&apos;article
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
