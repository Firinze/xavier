import Image from 'next/image'

/**
 * Il y a 21 logos "partena (1..21).webp" dans /public.
 * On en prend 8 puis on duplique pour un carousel infini.
 * Adaptez les noms/alt selon vos vrais clients.
 */
const logos: { src: string; alt: string }[] = [
  { src: '/partena (1).webp',  alt: 'Client 1' },
  { src: '/partena (2).webp',  alt: 'Client 2' },
  { src: '/partena (3).webp',  alt: 'Client 3' },
  { src: '/partena (4).webp',  alt: 'Client 4' },
  { src: '/partena (5).webp',  alt: 'Client 5' },
  { src: '/partena (6).webp',  alt: 'Client 6' },
  { src: '/partena (7).webp',  alt: 'Client 7' },
  { src: '/partena (8).webp',  alt: 'Client 8' },
  { src: '/partena (9).webp',  alt: 'Client 9' },
  { src: '/partena (10).webp', alt: 'Client 10' },
  { src: '/partena (11).webp', alt: 'Client 11' },
  { src: '/partena (12).webp', alt: 'Client 12' },
  { src: '/partena (13).webp', alt: 'Client 13' },
  { src: '/partena (14).webp', alt: 'Client 14' },
  { src: '/partena (15).webp', alt: 'Client 15' },
  { src: '/partena (16).webp', alt: 'Client 16' },
  { src: '/partena (17).webp', alt: 'Client 17' },
  { src: '/partena (18).webp', alt: 'Client 18' },
  { src: '/partena (19).webp', alt: 'Client 19' },
  { src: '/partena (20).webp', alt: 'Client 20' },
  { src: '/partena (21).webp', alt: 'Client 21' },
]

export default function TrustBar() {
  /* Duplication pour boucle infinie fluide */
  const doubled = [...logos, ...logos]

  return (
    <section className="trust-bar" aria-label="Clients de Xavier Degraux">
      <p className="trust-bar-label">Ils font confiance à Xavier</p>
      <div className="logos-track-wrap">
        {/* aria-hidden : contenu décoratif dupliqué */}
        <div className="logos-track" aria-hidden="true">
          {doubled.map((logo, i) => (
            <div key={i} style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }} aria-hidden="true">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={160}
                height={48}
                style={{ width: '160px', height: 'auto', objectFit: 'contain' }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
