'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Mail, CheckCircle } from 'lucide-react'

export default function Newsletter() {
  const [prenom, setPrenom] = useState('')
  const [email, setEmail]   = useState('')
  const [succes, setSucces] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    /* TODO : intégrer votre ESP (Mailchimp, Brevo, ConvertKit…) */
    console.log('Inscription newsletter :', { prenom, email })
    setSucces(true)
  }

  return (
    <section className="newsletter" id="newsletter">
      <div className="container">
        <div className="newsletter-inner">

          {/* Texte */}
          <div className="newsletter-text reveal">
            <h2>
              Chaque semaine, les tendances LinkedIn<br className="hidden-mobile" />
              que vos concurrents n&apos;ont pas encore vues.
            </h2>
            <p>
              Rejoignez +8&nbsp;000 professionnels du marketing, des RH et de la
              communication. Analyse, veille, décryptages — rien que du concret,
              pas de bruit.
            </p>
          </div>

          {/* Formulaire */}
          <div className="reveal reveal-delay-1">
            {succes ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#fff' }}>
                <CheckCircle size={28} aria-hidden="true" />
                <p style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
                  Merci {prenom}&nbsp;! Vous êtes inscrit(e).
                </p>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <input
                    type="text"
                    placeholder="Votre prénom"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    required
                    id="newsletter-prenom"
                    name="prenom"
                    autoComplete="given-name"
                    aria-label="Votre prénom"
                  />
                </div>
                <div className="form-row">
                  <input
                    type="email"
                    placeholder="Votre email professionnel"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    id="newsletter-email"
                    name="email"
                    autoComplete="email"
                    aria-label="Votre adresse email"
                  />
                  <button className="btn-white" type="submit" id="newsletter-submit">
                    Je m&apos;abonne
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
                <p className="form-notice">
                  En vous inscrivant, vous acceptez de recevoir la newsletter de Xavier Degraux.
                  Désinscription possible à tout moment.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
