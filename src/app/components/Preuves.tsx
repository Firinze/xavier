const chiffres = [
  {
    num: '4.9/5',
    label: 'Satisfaction',
    sub: 'Note moyenne des formations',
  },
  {
    num: '+200',
    label: 'Entreprises',
    sub: 'accompagnées FR/BE/LU',
  },
  {
    num: '+8\u00A0000',
    label: 'Abonnés experts',
    sub: 'à la newsletter hebdo',
  },
  {
    num: '+1\u00A0500',
    label: 'Professionnels formés',
    sub: 'aux méthodes LinkedIn',
  },
]

export default function Preuves() {
  return (
    <section className="preuves" aria-label="Chiffres clés">
      <div className="container">
        <div className="preuves-grid">
          {chiffres.map((c, i) => (
            <div
              key={c.label}
              className={`preuve-item reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
            >
              <div className="preuve-num">{c.num}</div>
              <div className="preuve-label">
                <strong>{c.label}</strong>
                {c.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
