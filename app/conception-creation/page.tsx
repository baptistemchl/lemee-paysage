import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, getBreadcrumb } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Conception & Création de jardins — Paysagiste Bretagne | Lemée Paysage',
  description: "Lemée Paysage : conception et création de jardins sur mesure en Bretagne. Massifs, plantations, bassins, maçonnerie paysagère. Pléneuf-Val-André, Erquy, Lamballe. Devis gratuit.",
  alternates: { canonical:`${SITE_URL}/conception-creation` },
};

const WP = 'https://www.lemee-paysage.fr/wp-content/uploads';

export default function ConceptionPage() {
  const bc = getBreadcrumb([{name:'Accueil',url:'/'},{name:'Conception & Création',url:'/conception-creation'}]);
  return (
    <>
      <ScrollRevealWrapper/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(bc) }}/>

      <section className="relative pt-32 pb-20 min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <Image src={`${WP}/2018/02/Erquy-amenagement-paysager-massif-traverses-ardoises.jpg`}
            alt="Aménagement paysager massifs ardoises Erquy — Lemée Paysage" fill priority className="object-cover" sizes="100vw"/>
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 to-night/40"/>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
          <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-8">
            <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
            <span>›</span>
            <span className="text-lime" aria-current="page">Conception & Création</span>
          </nav>
          <p className="label mb-4">Création de jardins</p>
          <h1 className="font-display text-snow leading-[1.03] mb-6" style={{fontSize:'clamp(2.4rem,5vw,4.5rem)'}}>
            Conception &amp; Création<br /><span className="text-lime">de jardins sur mesure</span>
          </h1>
          <p className="font-body text-silver text-xl max-w-xl leading-relaxed mb-8">
            De la conception 2D/3D à la réalisation complète — massifs, bassins, maçonnerie,
            allées. Lemée Paysage aménage votre extérieur avec expertise à Pléneuf-Val-André,
            Erquy et Lamballe.
          </p>
          <Link href="/nous-contacter" className="btn-primary">
            Devis création jardin
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Notre approche</p>
            <h2 className="section-title mb-5">Un jardin pensé<br /><span className="text-lime">pour vous</span></h2>
            <p className="body-text mb-4">Chaque projet commence par un rendez-vous gratuit sur votre terrain pour comprendre votre vision, votre mode de vie et vos contraintes. Nous concevons ensuite un plan adapté avant de réaliser tous les travaux.</p>
            <div className="flex flex-col gap-3 mt-6 mb-8">
              {[
                ['Végétal','Massifs, plantations, toitures végétales, haies'],
                ['Eau','Bassins, cascades, fontaines, piscines naturelles'],
                ['Maçonnerie','Dallages, pavages, murets, allées, escaliers'],
                ['Bois','Terrasses, bardages, abris, pergolas, claustras'],
                ['Aluminium','Clôtures, portails, claustra, garde-corps'],
              ].map(([t,d])=>(
                <div key={t} className="flex gap-3 bg-night-mid border border-white/5 p-4 hover:border-lime/20 transition-colors">
                  <span className="text-lime">✦</span>
                  <div>
                    <p className="font-sans text-sm font-semibold text-snow">{t}</p>
                    <p className="font-body text-silver text-sm">{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/nous-contacter" className="btn-primary">Demander mon devis</Link>
          </div>
          <div className="reveal-right grid grid-cols-2 gap-3">
            {[
              {src:`${WP}/2018/02/Erquy-amenagement-paysager-massif-traverses-ardoises.jpg`, alt:'Massifs ardoises Erquy'},
              {src:`${WP}/2018/02/val-andre-bassin-cascade-fontaine-terrasse-bois.jpg`, alt:'Bassin cascade Val-André'},
              {src:`${WP}/2018/02/Lamballe-marche-pierre-bleu-vietnam-paysagiste.jpg`, alt:'Maçonnerie Pierre Lamballe'},
              {src:`${WP}/2015/03/v9.jpg`, alt:'Massif végétal jardin'},
            ].map((img,i)=>(
              <div key={i} className="img-zoom aspect-[4/3] relative overflow-hidden">
                <Image src={img.src} alt={`${img.alt} — Lemée Paysage`} fill className="object-cover" sizes="25vw"/>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-night-mid text-center border-y border-white/5 reveal">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-display text-snow text-3xl mb-4">Créons votre jardin idéal</h2>
          <p className="body-text mb-8">Premier rendez-vous gratuit et sans engagement sur votre terrain.</p>
          <Link href="/nous-contacter" className="btn-primary">Devis gratuit</Link>
        </div>
      </section>
    </>
  );
}
