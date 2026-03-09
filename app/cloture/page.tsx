import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, getServicePageSchema, getBreadcrumb } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Clôture aluminium & portail design — Paysagiste Erquy, Lamballe, Pléneuf-Val-André',
  description: "Lemée Paysage pose vos clôtures aluminium, portails coulissants, claustra et brise-vue à Erquy, Lamballe, Pléneuf-Val-André. Design moderne, qualité premium. Devis gratuit.",
  keywords: ['clôture aluminium bretagne','portail aluminium erquy','clôture design lamballe','claustra pléneuf val andré','brise vue aluminium côtes armor'],
  alternates: { canonical:`${SITE_URL}/cloture` },
};

const WP = 'https://www.lemee-paysage.fr/wp-content/uploads';
const imgs = [
  { src:`${WP}/2018/02/Cloture-et-portail-aluminium-coullissant-amandiers-6.jpg`, alt:'Clôture et portail aluminium coulissant à Lamballe', tag:'Portail coulissant', loc:'Lamballe' },
  { src:`${WP}/2018/02/portail-aluminium-design-bicolore-clotalys.jpg`,           alt:'Portail aluminium design bicolore Clotalys',         tag:'Portail design',    loc:'Erquy' },
  { src:`${WP}/2018/02/brise-vue-aluminium-motif-tribal-clotalys-13.jpg`,         alt:'Brise-vue aluminium motif tribal',                   tag:'Brise-vue',         loc:'Pléneuf-Val-André' },
  { src:`${WP}/2018/02/Claustra-aluminium-terrasse-clotalys-amandiers-4.jpg`,     alt:'Claustra aluminium terrasse amandiers',              tag:'Claustra',          loc:'Val-André' },
  { src:`${WP}/2018/02/Portail-aluminium-design-motif-amandiers.jpg`,             alt:'Portail aluminium motif amandiers',                  tag:'Portail amandiers', loc:'Côtes-d\'Armor' },
  { src:`${WP}/2015/03/cloture-aluminium-design-Amandiers.jpg`,                   alt:'Clôture aluminium design Amandiers',                 tag:'Clôture design',    loc:'Bretagne' },
];

export default function CloturePage() {
  const breadcrumb = getBreadcrumb([{name:'Accueil',url:'/'},{name:'Clôture',url:'/cloture'}]);
  return (
    <>
      <ScrollRevealWrapper />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(breadcrumb) }}/>

      <section className="relative pt-32 pb-20 min-h-[65vh] flex items-center">
        <div className="absolute inset-0">
          <Image src={`${WP}/2018/02/Cloture-et-portail-aluminium-coullissant-amandiers-6.jpg`} alt="Clôture portail aluminium coulissant — Lemée Paysage" fill priority className="object-cover" sizes="100vw"/>
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 to-night/40"/>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
          <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-8">
            <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
            <span>›</span>
            <span className="text-lime" aria-current="page">Clôture</span>
          </nav>
          <p className="label mb-4">Spécialiste clôture & portail</p>
          <h1 className="font-display text-snow leading-[1.03] mb-6" style={{fontSize:'clamp(2.4rem,5vw,4.5rem)'}}>
            Clôture aluminium<br /><span className="text-lime">&amp; portails design</span>
          </h1>
          <p className="font-body text-silver text-xl max-w-xl leading-relaxed mb-8">
            Portails coulissants, clôtures design, claustra, brise-vue. Lemée Paysage installe des solutions aluminium sur mesure à <strong className="text-snow">Erquy</strong>, <strong className="text-snow">Lamballe</strong> et <strong className="text-snow">Pléneuf-Val-André</strong>.
          </p>
          <Link href="/nous-contacter" className="btn-primary">
            Devis clôture gratuit
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Nos solutions aluminium</p>
            <h2 className="section-title mb-5">Clôture, portail<br /><span className="text-lime">& claustra sur mesure</span></h2>
            <p className="body-text mb-6">Distributeur agréé <strong className="text-snow">Clotalys</strong>, nous proposons une gamme complète de clôtures et portails aluminium alliant esthétique contemporaine et durabilité. Chaque installation est réalisée sur mesure selon votre propriété.</p>
            <div className="grid grid-cols-1 gap-3 mb-8">
              {[
                ['Portails coulissants & battants','Motorisation disponible, design sur mesure'],
                ['Clôtures aluminium','Motifs variés, couleurs RAL au choix'],
                ['Claustra & brise-vue','Intimité et style pour votre terrasse'],
                ['Garde-corps','Sécurité et esthétique pour vos terrasses surélevées'],
              ].map(([t,d])=>(
                <div key={t} className="flex gap-4 bg-night-mid border border-white/5 p-4 hover:border-lime/20 transition-colors">
                  <span className="text-lime mt-0.5">✦</span>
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
            {imgs.slice(0,4).map((img,i)=>(
              <div key={i} className="img-zoom aspect-[4/3] relative overflow-hidden">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="25vw"/>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-night-mid">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-10 reveal">
            <p className="label mb-3 lime-line-center">Galerie</p>
            <h2 className="section-title">Nos clôtures &amp; portails<br /><span className="text-lime">réalisés en Bretagne</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px]">
            {imgs.map((img,i)=>(
              <div key={i} className={`img-zoom group relative overflow-hidden reveal delay-${Math.min(i*80,300)} ${i===0?'md:col-span-2':''}`}>
                <Image src={img.src} alt={`${img.alt} — Lemée Paysage`} fill className="object-cover" sizes="33vw"/>
                <div className="absolute inset-0 bg-night/0 group-hover:bg-night/60 transition-all duration-500 flex items-end p-4">
                  <div className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="font-sans text-[9px] text-lime tracking-widest uppercase">{img.loc}</p>
                    <p className="font-display text-snow text-lg">{img.tag}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-white/5 text-center reveal">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-snow text-3xl mb-4">Clôture aluminium à Erquy, Lamballe &amp; Pléneuf-Val-André</h2>
          <p className="body-text mb-8">Lemée Paysage est votre spécialiste clôture et portail aluminium dans les Côtes-d'Armor. Nous vous conseillons dans le choix du modèle, la motorisation et la couleur, puis réalisons la pose dans les règles de l'art.</p>
          <Link href="/nous-contacter" className="btn-primary">Devis gratuit</Link>
        </div>
      </section>
    </>
  );
}
