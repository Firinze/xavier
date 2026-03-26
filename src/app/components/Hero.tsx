import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <>
    <section className="hero-full">
      <div className="hero-content">
        <h1>
          Transformez LinkedIn<br />
          <em>en canal de revenus réels.</em>
        </h1>

        <p className="hero-sub">
          <strong>Votre équipe sur LinkedIn. Enfin visible. Vraiment.</strong><br />
          Je forme vos collaborateurs et construis votre stratégie pour arrêter de publier dans le vide et commencer à convertir.
        </p>

        {/* Image visible uniquement sur mobile pour respecter l'ordre exact : Texte -> Image -> CTA */}
        <div className="hero-visual-mobile hidden-desktop">
          <Image
            src="/Xavier.webp"
            alt="Xavier Degraux, expert LinkedIn"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            priority
            sizes="100vw"
          />
        </div>

        <div className="hero-cta-group">
          <Link href="#offres" className="btn-primary" id="hero-cta-primary">
            Je veux une stratégie qui convertit
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="hero-visual hidden-mobile">
        <Image
          src="/Xavier.webp"
          alt="Xavier Degraux, expert LinkedIn"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
          priority
          sizes="50vw"
        />
        {/* Effet blur pour fondre doucement l'image avec le blanc */}
        <div className="hero-blur"></div>
      </div>
    </section>

    {/* Section de scroll indépendante, visuellement entre Hero et TrustBar */}
    <div className="scroll-wrapper">
      <Link href="#offres" className="scroll-indicator" aria-label="Découvrir la suite">
        <span style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Scrollez</span>
        <div className="scroll-circle">
          <ArrowDown size={18} aria-hidden="true" />
        </div>
      </Link>
    </div>
    </>
  )
}
