'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-label="Xavier Degraux — Accueil" onClick={() => setIsMenuOpen(false)}>
          <Image
            src="/logo (2).png"
            alt="Xavier Degraux"
            width={140}
            height={36}
            style={{ width: '140px', height: 'auto' }}
            priority
          />
        </Link>

        <ul className={`nav-links${isMenuOpen ? ' open' : ''}`}>
          <li><Link href="#offres" onClick={() => setIsMenuOpen(false)}>Formations</Link></li>
          <li><Link href="#offres" onClick={() => setIsMenuOpen(false)}>Consultance</Link></li>
          <li><Link href="#blog" onClick={() => setIsMenuOpen(false)}>Blog</Link></li>
          <li><Link href="#newsletter" onClick={() => setIsMenuOpen(false)}>Newsletter</Link></li>
          <li>
            <Link href="#newsletter" className="nav-cta" id="nav-contact-cta" onClick={() => setIsMenuOpen(false)}>
              Prendre contact
            </Link>
          </li>
        </ul>

        {/* Icône menu mobile */}
        <button
          className="nav-menu-btn"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </nav>
  )
}
