import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, getServicePageSchema, getBreadcrumb } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Terrasse bois, dallage et grès en Bretagne — Paysagiste Pléneuf-Val-André, Erquy, Lamballe',
  description: "Lemée Paysage crée votre terrasse sur mesure : bois ipé, dallage grès, pierre naturelle. Paysagiste spécialiste terrasse à Pléneuf-Val-André, Erquy, Lamballe et tout le littoral breton. Devis gratuit.",
  keywords: ['terrasse paysagiste bretagne','terrasse bois erquy','terrasse dallage pléneuf val andré','terrasse ipé lamballe','création terrasse côtes armor'],
  alternates: { canonical:`${SITE_URL}/terrasse` },
  openGraph: { title:'Terrasse — Lemée Paysage', description:'Terrasse bois, dallage, grès. Pléneuf-Val-André, Erquy, Lamballe.', url:`${SITE_URL}/terrasse` },
};

const WP = 'https://www.lemee-paysage.fr/wp-content/uploads';
const terrasseImgs = [
  { src:`${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg`,    alt:'Terrasse dallage grès Pléneuf-Val-André',     tag:'Dallage grès',        loc:'Pléneuf-Val-André' },
  { src:`${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-3.jpg`,    alt:'Terrasse grès vue jardin Pléneuf',            tag:'Grès cérame',         loc:'Pléneuf-Val-André' },
  { src:`${WP}/2018/02/Pleneuf-val-andre-terasse-ipe-bois-exotique.jpg`,          alt:'Terrasse ipé bois exotique Val-André',        tag:'Ipé exotique',        loc:'Val-André' },
  { src:`${WP}/2018/02/Dahouet-pleneuf-escalier-bois-paysager.jpg`,              alt:'Escalier bois paysager Dahouet Pléneuf',      tag:'Escalier bois',       loc:'Dahouet' },
  { src:`${WP}/2018/02/val-andre-bassin-cascade-fontaine-terrasse-bois.jpg`,      alt:'Terrasse bois avec bassin cascade Val-André', tag:'Terrasse & bassin',   loc:'Val-André' },
  { src:`${WP}/2015/03/b8.jpg`,                                                   alt:'Terrasse bois réalisation Bretagne',          tag:'Terrasse bois',       loc:'Côtes-d\'Armor' },
];

const materiaux = [
  { name:'Bois ipé',          desc:'Bois exotique ultra-résistant, esthétique noble. Idéal en bord de mer.', img:`${WP}/2018/02/Pleneuf-val-andre-terasse-ipe-bois-exotique.jpg` },
  { name:'Dallage grès',      desc:'Longévité maximale, entretien minimal. Finitions contemporaines ou naturelles.', img:`${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg` },
  { name:'Pierre naturelle',  desc:'Pierre bleue Vietnam, granit breton. Authenticité et durabilité garanties.', img:`${WP}/2018/02/Lamballe-marche-pierre-bleu-vietnam-paysagiste.jpg` },
  { name:'Bois composite',    desc:'Imitation bois sans entretien. Résistant aux UV et à l\'humidité bretonne.', img:`${WP}/2015/03/b7.jpg` },
];

export default function TerrassePage() {
  const breadcrumb = getBreadcrumb([{name:'Accueil',url:'/'},{name:'Terrasse',url:'/terrasse'}]);
  const schema = getServicePageSchema('Terrasse bois et pierre en Bretagne','Création de terrasses sur mesure : ipé, grès, dallage, pierre naturelle à Pléneuf-Val-André, Erquy, Lamballe.','/terrasse');
  return (
    <>
      <ScrollRevealWrapper />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(breadcrumb) }}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(schema) }}/>

      {/* Hero */}
      <section className="relative pt-32 pb-20 min-h-[65vh] flex items-center">
        <div className="absolute inset-0">
          <Image src={`${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg`} alt="Terrasse dallage grès à Pléneuf-Val-André — Lemée Paysage" fill priority className="object-cover" sizes="100vw"/>
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 to-night/40"/>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
          <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-8" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
            <span aria-hidden="true">›</span>
            <span className="text-lime" aria-current="page">Terrasse</span>
          </nav>
          <p className="label mb-4">Spécialiste terrasse · Bretagne</p>
          <h1 className="font-display text-snow leading-[1.03] mb-6" style={{fontSize:'clamp(2.4rem,5vw,4.5rem)'}}>
            Terrasse bois, dallage<br /><span className="text-lime">&amp; pierre naturelle</span>
          </h1>
          <p className="font-body text-silver text-xl max-w-xl leading-relaxed mb-8">
            Lemée Paysage crée votre terrasse sur mesure à <strong className="text-snow">Pléneuf-Val-André</strong>,
            <strong className="text-snow"> Erquy</strong>, <strong className="text-snow">Lamballe</strong>
            et dans toute la Bretagne.
          </p>
          <Link href="/nous-contacter" className="btn-primary">
            Devis terrasse gratuit
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Notre expertise terrasse</p>
            <h2 className="section-title mb-5">La terrasse de vos rêves,<br /><span className="text-lime">réalisée par des experts</span></h2>
            <p className="body-text mb-4">Depuis plus de 10 ans, Lemée Paysage est le spécialiste des terrasses en <strong className="text-snow">bois, dallage et pierre naturelle</strong> sur le littoral breton. Chaque terrasse est conçue sur mesure en tenant compte de votre maison, de votre jardin et de votre style de vie.</p>
            <p className="body-text mb-8">Nous intervenons à <strong className="text-snow">Pléneuf-Val-André</strong>, <strong className="text-snow">Erquy</strong>, <strong className="text-snow">Val-André</strong>, <strong className="text-snow">Lamballe</strong>, <strong className="text-snow">Dahouet</strong> et dans un rayon de 200 km autour de Planguenoual.</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['Étude & devis gratuit','Installation soignée','Matériaux de qualité','Garantie décennale'].map(p=>(
                <div key={p} className="flex items-center gap-2">
                  <span className="text-lime text-sm">✓</span>
                  <span className="font-sans text-sm text-silver">{p}</span>
                </div>
              ))}
            </div>
            <Link href="/nous-contacter" className="btn-primary">Demander mon devis</Link>
          </div>
          <div className="reveal-right grid grid-cols-2 gap-3">
            {terrasseImgs.slice(0,4).map((img,i)=>(
              <div key={i} className="img-zoom aspect-[4/3] relative overflow-hidden">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="25vw"/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Matériaux */}
      <section className="py-20 bg-night-mid">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12 reveal">
            <p className="label mb-3 lime-line-center">Matériaux disponibles</p>
            <h2 className="section-title">Nos matériaux de terrasse<br /><span className="text-lime">pour tous les styles</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {materiaux.map((m,i)=>(
              <div key={m.name} className={`card reveal delay-${i*100}`}>
                <div className="img-zoom aspect-[4/3] relative overflow-hidden">
                  <Image src={m.img} alt={m.name} fill className="object-cover" sizes="25vw"/>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-snow text-lg mb-2">{m.name}</h3>
                  <p className="font-body text-silver text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-10 reveal">
          <p className="label mb-3 lime-line-center">Terrasses réalisées</p>
          <h2 className="section-title">Nos réalisations<br /><span className="text-lime">en Bretagne</span></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px]">
          {terrasseImgs.map((img,i)=>(
            <div key={i} className={`img-zoom group relative overflow-hidden reveal delay-${Math.min(i*80,300)} ${i===0?'md:col-span-2 md:row-span-2':''}`}>
              <Image src={img.src} alt={`${img.alt} — Lemée Paysage`} fill className="object-cover" sizes="(max-width:768px) 50vw, 33vw"/>
              <div className="absolute inset-0 bg-night/0 group-hover:bg-night/55 transition-all duration-500 flex items-end p-4">
                <div className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="font-sans text-[9px] text-lime tracking-widest uppercase">{img.loc}</p>
                  <p className="font-display text-snow text-lg">{img.tag}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO text block — mots-clés naturels */}
      <section className="py-16 bg-night-mid border-y border-white/5">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center reveal">
          <h2 className="font-display text-snow text-3xl mb-5">Paysagiste terrasse à Pléneuf-Val-André, Erquy &amp; Lamballe</h2>
          <p className="body-text">
            Vous cherchez un paysagiste pour créer votre terrasse à <strong className="text-snow">Pléneuf-Val-André</strong> ou <strong className="text-snow">Erquy</strong>&nbsp;?
            Lemée Paysage intervient sur tout le littoral des <strong className="text-snow">Côtes-d'Armor</strong> pour la pose de terrasses en bois, dallage grès ou pierre naturelle.
            Contactez-nous pour un devis gratuit.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center reveal">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-display text-snow text-4xl mb-4">Devis terrasse gratuit</h2>
          <p className="body-text mb-8">Réponse sous 24h. Premier rendez-vous sur site sans engagement.</p>
          <Link href="/nous-contacter" className="btn-primary">Demander mon devis</Link>
        </div>
      </section>
    </>
  );
}
