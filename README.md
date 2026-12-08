<div align="center">

<h1>XAVIER DEGRAUX : TEMPLATE SITE VITRINE B2B</h1>

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Server Components](https://img.shields.io/badge/Architecture-Server_Components_First-1D79BD?style=for-the-badge)](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
[![Live Demo](https://img.shields.io/badge/Live_Demo-xavier--tawny.vercel.app-0D5A93?style=for-the-badge&logo=vercel&logoColor=white)](https://xavier-tawny.vercel.app)
[![Author](https://img.shields.io/badge/Author-Firinze_Gbenito_Dossou-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Firinze)

<br />

### Exemplaire de site vitrine et template de landing page B2B pour consultants, formateurs et experts indépendants

**Une base Next.js rapide, orientée conversion et facilement personnalisable, conçue autour d'un cas concret de consultant et formateur LinkedIn (Xavier Degraux).**

</div>

---

> [!NOTE]
> **Démonstration en ligne** : Le rendu complet de cet exemplaire est visible sur [xavier-tawny.vercel.app](https://xavier-tawny.vercel.app). Le projet sert à la fois de vitrine de démonstration et de modèle prêt à être adapté pour tout indépendant, cabinet de conseil ou organisme de formation.

---

## Table des matières

1. [Présentation et objectif du template](#1-présentation-et-objectif-du-template)
2. [Points forts techniques](#2-points-forts-techniques)
3. [Structure de la page et composants](#3-structure-de-la-page-et-composants)
4. [Arborescence du projet](#4-arborescence-du-projet)
5. [Démarrage rapide](#5-démarrage-rapide)
6. [Guide de personnalisation](#6-guide-de-personnalisation)
7. [Déploiement sur Vercel](#7-déploiement-sur-vercel)
8. [Auteur](#8-auteur)

---

## 1. Présentation et objectif du template

Ce dépôt propose un exemplaire complet de **landing page B2B haute conversion** réalisé avec Next.js 16 (App Router) et React 19.

Il met en scène l'activité d'un consultant et formateur indépendant avec un parcours éditorial structuré pour transformer les visiteurs en prospects qualifiés :
- **Accroche claire** : Proposition de valeur immédiate dès le premier écran.
- **Preuve sociale** : Barre de logos clients en défilement continu et chiffres clés vérifiables.
- **Segmentation par besoin** : Trois cartes d'offres centrées sur les problèmes concrets des décideurs.
- **Réassurance méthodologique** : Processus d'accompagnement en trois étapes simples.
- **Autorité éditoriale et capture de leads** : Grille d'articles récents et bloc d'inscription à la newsletter.

---

## 2. Points forts techniques

| Aspect | Choix technique | Bénéfice |
| :--- | :--- | :--- |
| **Rendu serveur par défaut** | Server Components sur 7 sections sur 10 | JavaScript client minimal et affichage initial rapide |
| **Typographie auto-hébergée** | `next/font/google` (`Outfit` et `DM Sans`) | Zéro requête CSS externe vers Google Fonts au chargement |
| **Optimisation d'images** | `next/image` avec formats `image/avif` et `image/webp` | Poids réduit et chargement prioritaire du visuel Hero |
| **Animations légères** | `IntersectionObserver` natif (`ScrollReveal.tsx`) | Apparition fluide au défilement sans dépendance lourde |
| **SEO et partage social** | `Metadata` complet (`title`, `description`, `openGraph`, `twitter`) | Prévisualisation propre sur LinkedIn, X et moteurs de recherche |
| **Iconographie** | `lucide-react` | Icônes vectorielles cohérentes et légères |

---

## 3. Structure de la page et composants

La page principale ([src/app/page.tsx](./src/app/page.tsx)) assemble les sections dans l'ordre suivant :

| Ordre | Composant | Type | Rôle dans la page |
| :--- | :--- | :--- | :--- |
| 1 | [Navigation.tsx](./src/app/components/Navigation.tsx) | Client Component | Barre fixe sensible au scroll (`window.scrollY > 20`) avec menu mobile responsive |
| 2 | [Hero.tsx](./src/app/components/Hero.tsx) | Server Component | Titre principal, sous-titre, portrait responsive (ordre texte -> image -> CTA sur mobile) et indicateur de scroll |
| 3 | [TrustBar.tsx](./src/app/components/TrustBar.tsx) | Server Component | Carrousel horizontal continu affichant 21 logos clients (`public/partena (1..21).webp`) |
| 4 | [Offres.tsx](./src/app/components/Offres.tsx) | Server Component | 3 cartes d'offres orientées problèmes clients (formation équipe, visibilité/ROI, stratégie B2B) |
| 5 | [Preuves.tsx](./src/app/components/Preuves.tsx) | Server Component | Grille de 4 indicateurs clés (note de satisfaction, entreprises accompagnées, abonnés, professionnels formés) |
| 6 | [Process.tsx](./src/app/components/Process.tsx) | Server Component | Méthode d'intervention en 3 étapes numérotées et bouton d'appel découverte |
| 7 | [Blog.tsx](./src/app/components/Blog.tsx) | Server Component | Grille de 3 articles récents avec étiquette thématique, date, temps de lecture et visuel |
| 8 | [Newsletter.tsx](./src/app/components/Newsletter.tsx) | Client Component | Formulaire interactif (prénom + email) avec validation HTML et message de confirmation |
| 9 | [Footer.tsx](./src/app/components/Footer.tsx) | Server Component | Coordonnées, liens Services et Ressources, réseaux sociaux et mentions légales |
| 10 | [ScrollReveal.tsx](./src/app/components/ScrollReveal.tsx) | Client Component | Observateur sans rendu DOM qui active la classe `.visible` sur les éléments `.reveal` |

---

## 4. Arborescence du projet

```text
xavier/
|-- public/
|   |-- Xavier.webp                         # Portrait principal du consultant
|   |-- logo (2).png                        # Logo utilisé dans Navigation, Footer et OpenGraph
|   |-- partena (1..21).webp                # 21 logos clients pour le carrousel TrustBar
|   -- *.webp                              # Visuels d'articles pour la section Blog
|-- src/
|   -- app/
|       |-- components/
|       |   |-- Blog.tsx
|       |   |-- Footer.tsx
|       |   |-- Hero.tsx
|       |   |-- Navigation.tsx
|       |   |-- Newsletter.tsx
|       |   |-- Offres.tsx
|       |   |-- Preuves.tsx
|       |   |-- Process.tsx
|       |   |-- ScrollReveal.tsx
|       |   -- TrustBar.tsx
|       |-- globals.css                     # Variables CSS, mise en page, responsive et animations
|       |-- layout.tsx                      # Polices Google Fonts et métadonnées SEO
|       |-- page.module.css
|       -- page.tsx                        # Composition des sections de la landing page
|-- next.config.ts                          # Configuration AVIF/WebP et tailles d'images
|-- package.json
-- tsconfig.json
```

---

## 5. Démarrage rapide

### Prérequis
- **Node.js** 20+
- **npm**, **pnpm** ou **yarn**

### Installation et lancement

```bash
# 1. Cloner le dépôt
git clone https://github.com/Firinze/xavier.git
cd xavier

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrez `http://localhost:3000` dans votre navigateur.

### Build de production

```bash
npm run build
npm run start
```

---

## 6. Guide de personnalisation

Pour adapter cet exemplaire à votre propre activité ou à un nouveau client, modifiez uniquement les emplacements suivants :

| Élément à adapter | Fichier cible | Ce qu'il faut modifier |
| :--- | :--- | :--- |
| **SEO, titre, domaine et polices** | [src/app/layout.tsx](./src/app/layout.tsx) | Mettre à jour `metadata` (`title`, `description`, `keywords`, `openGraph`, `twitter`) et les polices `Outfit` / `DM_Sans` si besoin |
| **Couleurs et identité visuelle** | [src/app/globals.css](./src/app/globals.css) | Ajuster les variables CSS dans `:root` (`--blue`, `--blue-mid`, `--blue-light`, `--blue-dark`, `--max-w`) |
| **Logos clients et photos** | `public/` et [TrustBar.tsx](./src/app/components/TrustBar.tsx) | Remplacer `Xavier.webp`, `logo (2).png`, les logos `partena (1..21).webp` et mettre à jour leurs attributs `alt` |
| **Offres et propositions** | [Offres.tsx](./src/app/components/Offres.tsx) | Éditer le tableau `offres` (icône, intitulé douleur, titre, description, CTA) |
| **Chiffres clés** | [Preuves.tsx](./src/app/components/Preuves.tsx) | Éditer le tableau `chiffres` |
| **Étapes de la méthode** | [Process.tsx](./src/app/components/Process.tsx) | Éditer le tableau `etapes` |
| **Articles de veille** | [Blog.tsx](./src/app/components/Blog.tsx) | Mettre à jour le tableau `articles` et remplacer les liens `href="#"` par vos URL d'articles |
| **Formulaire Newsletter** | [Newsletter.tsx](./src/app/components/Newsletter.tsx) | Remplacer le `console.log` dans `handleSubmit` par un appel API vers votre outil d'emailing (Brevo, Resend, Mailchimp, ConvertKit) |
| **Pied de page et contact** | [Footer.tsx](./src/app/components/Footer.tsx) | Mettre à jour téléphone, email, liens sociaux et pages légales |

---

## 7. Déploiement sur Vercel

Le projet ne nécessite aucune variable d'environnement obligatoire par défaut (tant que le formulaire newsletter reste côté client).

1. Importez le dépôt sur [Vercel](https://vercel.com/new).
2. Conservez les commandes par défaut (`npm run build`).
3. Déployez : les images AVIF/WebP et les polices `next/font` sont automatiquement optimisées par Vercel.

---

## 8. Auteur

<div align="center">

### Conçu et développé par

**Firinze Gbenito Dossou**

[![GitHub](https://img.shields.io/badge/GitHub-Firinze-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Firinze)
[![Repository](https://img.shields.io/badge/Repository-xavier-1D79BD?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Firinze/xavier)
[![Live Demo](https://img.shields.io/badge/Live-xavier--tawny.vercel.app-0D5A93?style=for-the-badge&logo=vercel&logoColor=white)](https://xavier-tawny.vercel.app)

</div>
