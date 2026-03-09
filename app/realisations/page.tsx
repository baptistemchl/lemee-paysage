import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, getBreadcrumb } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Réalisations — Terrasses, Clôtures & Jardins en Bretagne | Lemée Paysage',
  description: "Galerie de réalisations Lemée Paysage : terrasses bois et pierre, clôtures aluminium, portails, bassins, massifs végétaux à Pléneuf-Val-André, Erquy, Lamballe. Paysagiste Bretagne.",
  keywords: ['réalisations paysagiste bretagne','terrasse bretagne photos','clôture aluminium réalisation','jardin bretagne avant après'],
  alternates: { canonical: `${SITE_URL}/realisations` },
};

const WP = 'https://www.lemee-paysage.fr/wp-content/uploads';

const categories = [
  {
    id: 'terrasse',
    label: 'Terrasses',
    href: '/terrasse',
    images: [
      { src:`${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg`,  alt:'Terrasse dallage grès à Pléneuf-Val-André', loc:'Pléneuf-Val-André', big:true },
      { src:`${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-3.jpg`,  alt:'Terrasse grès Pléneuf jardin',               loc:'Pléneuf',          big:false },
      { src:`${WP}/2018/02/Pleneuf-val-andre-terasse-ipe-bois-exotique.jpg`,        alt:'Terrasse ipé bois exotique Val-André',        loc:'Val-André',        big:false },
      { src:`${WP}/2018/02/Dahouet-pleneuf-escalier-bois-paysager.jpg`,             alt:'Escalier bois paysager Dahouet Pléneuf',      loc:'Dahouet',          big:false },
      { src:`${WP}/2018/02/val-andre-bassin-cascade-fontaine-terrasse-bois.jpg`,    alt:'Terrasse bois & bassin cascade Val-André',    loc:'Val-André',        big:false },
      { src:`${WP}/2015/03/b8.jpg`,                                                 alt:'Terrasse bois réalisation Bretagne',          loc:'Côtes-d\'Armor',   big:false },
      { src:`${WP}/2015/03/b7.jpg`,                                                 alt:'Terrasse bois construction Bretagne',         loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/b6.jpg`,                                                 alt:'Aménagement terrasse bois extérieur',         loc:'Bretagne',         big:false },
    ]
  },
  {
    id: 'cloture',
    label: 'Clôtures & Portails',
    href: '/cloture',
    images: [
      { src:`${WP}/2018/02/Cloture-et-portail-aluminium-coullissant-amandiers-6.jpg`,   alt:'Clôture portail aluminium coulissant',         loc:'Lamballe',         big:true },
      { src:`${WP}/2018/02/portail-aluminium-design-bicolore-clotalys.jpg`,              alt:'Portail aluminium bicolore Clotalys',           loc:'Erquy',            big:false },
      { src:`${WP}/2018/02/brise-vue-aluminium-motif-tribal-clotalys-13.jpg`,            alt:'Brise-vue aluminium motif tribal',              loc:'Pléneuf',          big:false },
      { src:`${WP}/2018/02/Claustra-aluminium-terrasse-clotalys-amandiers-4.jpg`,        alt:'Claustra aluminium terrasse amandiers',         loc:'Val-André',        big:false },
      { src:`${WP}/2018/02/Portail-aluminium-design-motif-amandiers.jpg`,                alt:'Portail aluminium motif amandiers',             loc:'Bretagne',         big:false },
      { src:`${WP}/2018/02/Cloture-et-portail-aluminium-modtif-tribal-clotalys-2.jpg`,  alt:'Clôture portail motif tribal Clotalys',        loc:'Côtes-d\'Armor',   big:false },
      { src:`${WP}/2015/03/cloture-aluminium-design-Amandiers.jpg`,                     alt:'Clôture aluminium design Amandiers',            loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/portail-aluminium-design-clotalys-fleur-2.jpg`,               alt:'Portail aluminium Clotalys motif fleur',        loc:'Bretagne',         big:false },
    ]
  },
  {
    id: 'vegetal',
    label: 'Végétal & Massifs',
    href: '/conception-creation',
    images: [
      { src:`${WP}/2018/02/Erquy-amenagement-paysager-massif-traverses-ardoises.jpg`,   alt:'Massifs traverses ardoises à Erquy',           loc:'Erquy',            big:true },
      { src:`${WP}/2018/02/Erquy-amenagement-paysager-massif-traverses-ardoises-2.jpg`, alt:'Aménagement massif traverses ardoises Erquy',  loc:'Erquy',            big:false },
      { src:`${WP}/2015/03/v9.jpg`,                                                     alt:'Massif végétal jardin Bretagne',               loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/v8.jpg`,                                                     alt:'Plantation massif jardin',                     loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/v7.jpg`,                                                     alt:'Végétation jardin paysager',                   loc:'Côtes-d\'Armor',   big:false },
      { src:`${WP}/2015/03/v6.jpg`,                                                     alt:'Jardin paysager naturel',                      loc:'Bretagne',         big:false },
    ]
  },
  {
    id: 'maconnerie',
    label: 'Maçonnerie',
    href: '/conception-creation',
    images: [
      { src:`${WP}/2018/02/Lamballe-marche-pierre-bleu-vietnam-paysagiste.jpg`,         alt:'Marches pierre bleue Vietnam à Lamballe',      loc:'Lamballe',         big:true },
      { src:`${WP}/2018/02/Lamballe-marche-pierre-bleu-vietnam-paysagiste-2.jpg`,       alt:'Escalier pierre bleue Vietnam Lamballe',       loc:'Lamballe',         big:false },
      { src:`${WP}/2015/03/m8.jpg`,                                                     alt:'Maçonnerie paysagère muret dallage',           loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/m6.jpg`,                                                     alt:'Dallage maçonnerie paysagère',                 loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/m5.jpg`,                                                     alt:'Pavage paysager maçonnerie',                   loc:'Côtes-d\'Armor',   big:false },
      { src:`${WP}/2015/03/m4.jpg`,                                                     alt:'Muret dallage jardin',                         loc:'Bretagne',         big:false },
    ]
  },
  {
    id: 'bassin',
    label: 'Bassins & Eau',
    href: '/conception-creation',
    images: [
      { src:`${WP}/2018/02/val-andre-bassin-cascade-fontaine-terrasse-bois.jpg`,        alt:'Bassin cascade fontaine terrasse bois Val-André', loc:'Val-André',     big:true },
      { src:`${WP}/2015/03/bas3.jpg`,                                                   alt:'Bassin cascade jardin paysager',               loc:'Bretagne',         big:false },
      { src:`${WP}/2015/03/bas2.jpg`,                                                   alt:'Bassin aquatique jardin',                      loc:'Côtes-d\'Armor',   big:false },
      { src:`${WP}/2015/03/bas1.jpg`,                                                   alt:'Bassin jardin paysager Bretagne',              loc:'Bretagne',         big:false },
    ]
  },
];

export default function RealisationsPage() {
  const breadcrumb = getBreadcrumb([{name:'Accueil',url:'/'},{name:'Réalisations',url:'/realisations'}]);
  return (
    <>
      <ScrollRevealWrapper/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(breadcrumb) }}/>

      {/* Header */}
      <section className="pt-36 pb-16 max-w-7xl mx-auto px-6 lg:px-10">
        <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-10" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
          <span aria-hidden="true">›</span>
          <span className="text-lime" aria-current="page">Réalisations</span>
        </nav>
        <div className="text-center reveal">
          <p className="label mb-4 lime-line-center">Portfolio</p>
          <h1 className="section-title mb-5">
            Terrasses · Clôtures · Jardins<br />
            <span className="text-lime">réalisés en Bretagne</span>
          </h1>
          <p className="body-text max-w-2xl mx-auto">
            Découvrez nos réalisations à Pléneuf-Val-André, Erquy, Lamballe et dans toute la Bretagne.
            Terrasses bois et pierre, clôtures aluminium, bassins, massifs végétaux — chaque projet est unique.
          </p>
        </div>
      </section>

      {/* Par catégorie */}
      {categories.map((cat) => (
        <section key={cat.id} className={`py-20 ${cat.id === 'cloture' || cat.id === 'bassin' ? 'bg-night-mid' : ''}`} aria-label={`Réalisations ${cat.label}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-end justify-between mb-8">
              <div className="reveal-left">
                <h2 className="font-display text-snow text-3xl md:text-4xl">
                  {cat.label}
                </h2>
                <div className="w-10 h-0.5 mt-3" style={{background:'var(--lime)'}}/>
              </div>
              <Link href={cat.href} className="font-sans text-[11px] tracking-wider text-lime hover:text-lime-light flex items-center gap-2 reveal-right">
                En savoir plus
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 auto-rows-[180px]">
              {cat.images.map((img, i) => (
                <div key={i}
                  className={`img-zoom group relative overflow-hidden reveal delay-${Math.min(i*60,300)} ${img.big ? 'md:col-span-2 md:row-span-2' : ''}`}>
                  <Image
                    src={img.src}
                    alt={`${img.alt} — Lemée Paysage`}
                    fill className="object-cover"
                    sizes="(max-width:768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-night/0 group-hover:bg-night/60 transition-all duration-500 flex items-end p-4">
                    <div className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="font-sans text-[8px] text-lime tracking-[0.3em] uppercase mb-0.5">{img.loc}</p>
                      <p className="font-display text-snow text-base leading-tight">{img.alt.split(' à ')[0].split(' —')[0]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-night-mid border-t border-white/5 text-center reveal">
        <div className="max-w-xl mx-auto px-6">
          <p className="label mb-4 lime-line-center">Votre projet</p>
          <h2 className="font-display text-snow text-4xl mb-4">Votre jardin sera<br /><span className="text-lime">notre prochaine réalisation</span></h2>
          <p className="body-text mb-8">Devis gratuit sous 24h. Intervention à Pléneuf-Val-André, Erquy, Lamballe et tout le littoral breton.</p>
          <Link href="/nous-contacter" className="btn-primary">Demander mon devis gratuit</Link>
        </div>
      </section>
    </>
  );
}
