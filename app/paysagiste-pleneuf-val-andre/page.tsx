import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, getBreadcrumb, GOOGLE_REVIEWS } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Paysagiste à Pléneuf-Val-André (22) — Terrasse Ipé & Grès, Clôture | Lemée Paysage',
  description: 'Lemée Paysage à Pléneuf-Val-André : terrasse grès et ipé exotique, clôture aluminium, jardin, bassin, escalier bois. Devis gratuit Val-André, Dahouet.',
  keywords: ['paysagiste pléneuf val andré','terrasse pléneuf','clôture aluminium val andré','jardin val andré','paysagiste dahouet'],
  alternates: { canonical: `${SITE_URL}/paysagiste-pleneuf-val-andre` },
};

export default function PagePaysagisteAPleneufValAndre() {
  const breadcrumb = getBreadcrumb([
    {name:'Accueil',url:'/'},
    {name:'Zones',url:'/zones'},
    {name:'Pléneuf-Val-André',url:'/paysagiste-pleneuf-val-andre'},
  ]);
  return (
    <>
      <ScrollRevealWrapper/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(breadcrumb) }}/>

      {/* Hero */}
      <section className="relative pt-32 pb-20 min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <Image src="https://www.lemee-paysage.fr/wp-content/uploads/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg" alt="Paysagiste Pléneuf-Val-André — Lemée Paysage" fill priority className="object-cover" sizes="100vw"/>
          <div className="absolute inset-0 bg-gradient-to-r from-night/92 to-night/40"/>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
          <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-8" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
            <span aria-hidden="true">›</span>
            <span className="text-lime" aria-current="page">Paysagiste Pléneuf-Val-André</span>
          </nav>
          <p className="label mb-4">Votre paysagiste à Pléneuf-Val-André (22)</p>
          <h1 className="font-display text-snow leading-[1.03] mb-6" style={{fontSize:'clamp(2.2rem,4.5vw,4rem)'}}>
            Paysagiste Pléneuf-Val-André<br />
            <span className="text-lime">terrasse · clôture · jardin</span>
          </h1>
          <p className="font-body text-silver text-xl max-w-xl leading-relaxed mb-8">
            Paysagiste référent sur Pléneuf-Val-André depuis plus de 10 ans, Lemée Paysage réalise terrasses en grès ou ipé exotique, clôtures aluminium, escaliers bois, bassins avec cascade, massifs végétaux à Val-André et Dahouet.
          </p>
          <Link href="/nous-contacter" className="btn-primary">
            Devis gratuit à Pléneuf-Val-André
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      {/* Services + photos */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Ce que nous faisons à Pléneuf-Val-André</p>
            <h2 className="section-title mb-5">
              Services paysagisme<br /><span className="text-lime">à Pléneuf-Val-André</span>
            </h2>
            <div className="flex flex-col gap-3 mb-8">
              {[
                ['Terrasses','Bois ipé, dallage grès, pierre naturelle — sur mesure'],
                ['Clôtures & portails','Aluminium design, motorisation disponible'],
                ['Aménagement jardin','Massifs, plantations, allées, bassins'],
                ['Entretien annuel','Taille, tonte, désherbage, plantations saisonnières'],
              ].map(([t,d]) => (
                <div key={t} className="flex gap-3 bg-night-mid border border-white/5 p-4 hover:border-lime/20 transition-colors">
                  <span className="text-lime mt-0.5">✦</span>
                  <div>
                    <p className="font-sans text-sm font-semibold text-snow">{t}</p>
                    <p className="font-body text-silver text-sm">{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/nous-contacter" className="btn-primary">Demander mon devis gratuit</Link>
          </div>
          <div className="reveal-right flex flex-col gap-3">
            <div className="img-zoom aspect-[16/9] relative overflow-hidden">
              <Image src="https://www.lemee-paysage.fr/wp-content/uploads/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg" alt="Terrasse dallage grès à Pléneuf-Val-André réalisation Lemée Paysage" fill className="object-cover" sizes="50vw"/>
            </div>
            <div className="img-zoom aspect-[16/9] relative overflow-hidden">
              <Image src="https://www.lemee-paysage.fr/wp-content/uploads/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-3.jpg" alt="Terrasse grès cérame Pléneuf vue jardin" fill className="object-cover" sizes="50vw"/>
            </div>
          </div>
        </div>
      </section>

      {/* Avis */}
      <section className="py-16 bg-night-mid border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <p className="label mb-6 text-center lime-line-center">Avis clients vérifiés</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {GOOGLE_REVIEWS.slice(0,2).map(r => (
              <div key={r.author} className="bg-night border border-white/5 p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({length:r.rating}).map((_,j) => <span key={j} className="text-lime text-sm">★</span>)}
                </div>
                <p className="font-body text-silver italic text-lg leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
                <p className="font-sans text-xs text-snow font-semibold">
                  {r.author} <span className="text-lime">· {r.location}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO text */}
      <section className="py-16 border-y border-white/5 text-center reveal">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-snow text-3xl mb-4">
            Lemée Paysage — Votre paysagiste à Pléneuf-Val-André
          </h2>
          <p className="body-text mb-3">
            Nous intervenons à Pléneuf-Val-André et dans les communes proches&nbsp;:
            <strong className="text-snow"> Erquy, Dahouet, Val-André, Lamballe, Saint-Brieuc</strong>.
          </p>
          <p className="body-text mb-8">
            Contactez-nous pour un premier rendez-vous gratuit et sans engagement sur votre propriété.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/nous-contacter" className="btn-primary">Devis gratuit à Pléneuf-Val-André</Link>
            <Link href="/realisations" className="btn-outline">Voir nos réalisations</Link>
          </div>
        </div>
      </section>
    </>
  );
}
