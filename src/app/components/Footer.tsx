import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

const services = [
  { label: "Formations LinkedIn", href: "#offres" },
  { label: "Consultance stratégie", href: "#offres" },
  { label: "Employee advocacy", href: "#offres" },
  { label: "Conférences", href: "#offres" },
];

const ressources = [
  { label: "Blog", href: "#blog" },
  { label: "Newsletter", href: "#newsletter" },
  { label: "Études LinkedIn", href: "#" },
  { label: "Presse", href: "#" },
];

export default function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Image
              src="/logo (2).png"
              alt="Xavier Degraux"
              width={140}
              height={32}
              style={{
                width: "140px",
                height: "auto",
                marginBottom: "16px",
              }}
            />
            <p>
              Expert LinkedIn indépendant depuis 2013. Consultant, formateur et
              conférencier en France, Belgique et Luxembourg.
            </p>
            <div className="footer-socials">
              <Link
                href="https://linkedin.com/in/xavierdegraux"
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Xavier Degraux"
              >
                <ExternalLink size={16} aria-hidden="true" />
              </Link>
              <Link
                href="https://twitter.com/xavierdegraux"
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X de Xavier Degraux"
              >
                <ExternalLink size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ressources */}
          <div className="footer-col">
            <h4>Ressources</h4>
            <ul>
              {ressources.map((r) => (
                <li key={r.label}>
                  <Link href={r.href}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <Link href="tel:+32479309356">+32 (0)479 309 356</Link>
              </li>
              <li>
                <Link href="mailto:xavier@xavierdegraux.be">
                  xavier@xavierdegraux.be
                </Link>
              </li>
              <li>
                <Link href="#newsletter" id="footer-contact-cta">
                  Réserver un appel
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bas de page */}
        <div className="footer-bottom">
          <p>© {annee} Xavier Degraux · Consultant et formateur</p>
          <div style={{ display: "flex", gap: 24 }}>
            <Link href="#">Conditions générales</Link>
            <Link href="#">Politique de confidentialité</Link>
            <Link href="#">Mentions légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
