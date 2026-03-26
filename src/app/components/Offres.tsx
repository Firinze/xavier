import Link from 'next/link'
import { Target, BarChart3, Rocket, ArrowRight } from 'lucide-react'

const offres = [
  {
    icon: <Target size={24} color="var(--blue)" aria-hidden="true" />,
    pain: 'Vous dirigez une équipe',
    title: 'Vos commerciaux sont invisibles sur LinkedIn',
    desc: "Vos concurrents captent les leads pendant que vos équipes publient dans le vide. Je forme vos collaborateurs à vendre sans vendre — avec l'employee advocacy qui fonctionne vraiment en B2B.",
    cta: 'Voir la formation équipe',
    id: 'offre-formation-equipe',
    delay: '',
  },
  {
    icon: <BarChart3 size={24} color="var(--blue)" aria-hidden="true" />,
    pain: "Vous voulez plus d'impact",
    title: 'Vous postez, vous avez peu de résultats',
    desc: "L'algorithme a changé, les règles aussi. Je vous montre exactement ce qui fonctionne en 2025 : stratégie de contenu, positionnement, personal branding — et surtout, comment mesurer le ROI réel.",
    cta: 'Diagnostic gratuit',
    id: 'offre-diagnostic',
    delay: ' reveal-delay-1',
  },
  {
    icon: <Rocket size={24} color="var(--blue)" aria-hidden="true" />,
    pain: 'Vous avez une stratégie à construire',
    title: 'LinkedIn a changé — votre approche aussi doit changer',
    desc: 'Social selling, GEO, thought leadership, employer branding… Je construis avec vous une stratégie LinkedIn cohérente, adaptée à vos marchés FR/BE/LU et mesurable dès la première semaine.',
    cta: 'Réserver un appel',
    id: 'offre-strategie',
    delay: ' reveal-delay-2',
  },
]

export default function Offres() {
  return (
    <section className="offres" id="offres">
      <div className="container">
        <div className="reveal">
          <span className="section-tag">Ce que je fais pour vous</span>
          <h2 className="section-title">
            Reconnaissez-vous<br />votre situation ?
          </h2>
          <p className="section-sub">
            Chaque intervention est taillée sur mesure. Quelle est votre priorité aujourd&apos;hui ?
          </p>
        </div>

        <div className="cards-grid">
          {offres.map((offre) => (
            <div key={offre.id} className={`card reveal${offre.delay}`}>
              <div className="card-icon">{offre.icon}</div>
              <p className="card-pain">{offre.pain}</p>
              <h3>{offre.title}</h3>
              <p>{offre.desc}</p>
              <Link href="#newsletter" className="card-cta" id={offre.id}>
                {offre.cta}
                <ArrowRight size={16} className="card-cta-arrow" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
