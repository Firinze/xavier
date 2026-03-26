import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const etapes = [
  {
    num: '1',
    title: 'On se parle',
    desc: 'Un appel de 30 minutes pour comprendre votre contexte, vos objectifs, vos contraintes. Gratuit, sans engagement.',
  },
  {
    num: '2',
    title: 'Je construis votre stratégie',
    desc: 'Formation, consultance ou accompagnement sur mesure — adapté à votre secteur, votre équipe, votre marché.',
  },
  {
    num: '3',
    title: 'Vous voyez les résultats',
    desc: "KPIs définis dès le départ. Résultats mesurables. Pas d'indicateurs de vanité — du business réel.",
  },
]

export default function Process() {
  return (
    <section className="process">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
          <span className="section-tag">La méthode</span>
          <h2 className="section-title">Simple, concret, mesurable</h2>
          <p className="section-sub" style={{ maxWidth: 'none' }}>
            Pas de théorie. Pas de slides oubliés le lendemain. Une progression concrète
            qui change les habitudes.
          </p>
        </div>

        <div className="process-steps">
          {etapes.map((etape, i) => (
            <div
              key={etape.num}
              className={`process-step reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
            >
              <div className="step-num" aria-hidden="true">{etape.num}</div>
              <h3 className="step-title">{etape.title}</h3>
              <p className="step-desc">{etape.desc}</p>
            </div>
          ))}
        </div>

        <div className="process-cta reveal">
          <Link href="#newsletter" className="btn-primary" id="process-cta">
            Réserver un appel découverte gratuit
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
