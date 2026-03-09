# 🌿 Lemée Paysage — Site Web Premium

Site web Next.js 14 ultra-optimisé SEO pour Lemée Paysage, paysagiste à Planguenoual (Bretagne).

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev
```

Le site est accessible sur **http://localhost:3000**

## 🌐 Déploiement sur Vercel

### Option 1 — Via GitHub (recommandé)
1. Pousser ce projet sur GitHub
2. Aller sur [vercel.com](https://vercel.com) → "Add New Project"
3. Importer votre dépôt GitHub
4. Cliquer **Deploy** — Vercel détecte automatiquement Next.js

### Option 2 — Via CLI
```bash
npm install -g vercel
vercel
```

## ⚙️ Configuration à personnaliser

### 1. Informations de l'entreprise
Modifier `lib/seo.ts` :
```ts
export const PHONE = '02 96 XX XX XX';   // ← Vrai numéro
export const SITE_URL = 'https://www.lemee-paysage.fr';
```

### 2. Formulaire de contact
Le formulaire dans `components/ContactForm.tsx` simule l'envoi.
Pour l'activer, intégrer [Formspree](https://formspree.io) ou [Resend](https://resend.com) :

```ts
// Remplacer dans handleSubmit :
const response = await fetch('https://formspree.io/f/VOTRE_ID', {
  method: 'POST',
  body: JSON.stringify(data),
  headers: { 'Content-Type': 'application/json' },
});
```

### 3. Google Search Console
Dans `app/layout.tsx`, remplacer :
```ts
verification: { google: 'VOTRE_CODE_GOOGLE_SEARCH_CONSOLE' }
```

### 4. Photos réelles
Remplacer les URLs Unsplash par des photos réelles du client :
- Placer les photos dans `/public/images/`
- Remplacer les `src` des composants `<Image>`

## 📁 Structure du projet

```
lemee-paysage/
├── app/
│   ├── layout.tsx              # Layout racine + SEO global
│   ├── page.tsx                # Page d'accueil
│   ├── globals.css             # Styles globaux + animations
│   ├── sitemap.ts              # Sitemap auto-généré (lemee-paysage.fr/sitemap.xml)
│   ├── robots.ts               # Robots.txt (lemee-paysage.fr/robots.txt)
│   ├── not-found.tsx           # Page 404
│   ├── conception-creation/    # Service conception
│   ├── entretien/              # Service entretien
│   ├── realisations/           # Portfolio
│   ├── nous-contacter/         # Contact + formulaire 3 étapes
│   ├── zones/                  # SEO local — zones d'intervention
│   ├── mentions-legales/       # Mentions légales
│   └── politique-confidentialite/
├── components/
│   ├── Header.tsx              # Navigation + menu mobile
│   ├── Footer.tsx              # Pied de page
│   ├── ContactForm.tsx         # Formulaire multi-étapes
│   └── ScrollRevealWrapper.tsx # Animations au scroll
└── lib/
    └── seo.ts                  # Config SEO centralisée + Schema.org
```

## ✅ Optimisations SEO incluses

- **Metadata Next.js** : title, description, keywords, OG, Twitter Cards
- **Schema.org** : LandscapingBusiness, BreadcrumbList, OfferCatalog
- **Sitemap XML** auto-généré : `/sitemap.xml`
- **Robots.txt** : `/robots.txt`
- **Canonical URLs** sur chaque page
- **Image optimization** : Next.js Image avec WebP/AVIF, lazy loading
- **Core Web Vitals** : fonts optimisées, pas de JS bloquant
- **Mobile-first** : responsive sur toutes les tailles d'écran
- **HTTPS** : forcé via headers de sécurité
- **Référencement local** : page Zones, Schema.org areaServed, fil d'Ariane

## 📊 Score PageSpeed attendu (après déploiement)
- Performance : **90-98/100**
- SEO : **95-100/100**
- Accessibilité : **90-95/100**
- Bonnes pratiques : **95-100/100**

---

*Développé par Agence IXP — Imaginez. eXistez. Partagez.*
