'use client'

import { useEffect } from 'react'

/**
 * ScrollReveal — Client Component minimal.
 * Observe tous les éléments .reveal et ajoute la classe .visible
 * quand ils entrent dans le viewport.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    reveals.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  /* Pas de rendu — ce composant ne fait qu'attacher un observateur */
  return null
}
