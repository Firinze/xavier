import Navigation  from '@/app/components/Navigation'
import Hero        from '@/app/components/Hero'
import TrustBar    from '@/app/components/TrustBar'
import Offres      from '@/app/components/Offres'
import Preuves     from '@/app/components/Preuves'
import Process     from '@/app/components/Process'
import Blog        from '@/app/components/Blog'
import Newsletter  from '@/app/components/Newsletter'
import Footer      from '@/app/components/Footer'
import ScrollReveal from '@/app/components/ScrollReveal'

export default function Page() {
  return (
    <>
      {/* Navigation fixe — Client Component (scroll-aware) */}
      <Navigation />

      <main>
        {/* Sections — Server Components (rendu côté serveur) */}
        <Hero />
        <TrustBar />
        <Offres />
        <Preuves />
        <Process />
        <Blog />

        {/* Newsletter — Client Component (formulaire interactif) */}
        <Newsletter />
      </main>

      <Footer />

      {/* Animations au scroll — Client Component sans rendu */}
      <ScrollReveal />
    </>
  )
}
