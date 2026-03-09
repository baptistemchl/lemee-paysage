import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, PHONE, GOOGLE_REVIEWS, AGGREGATE_RATING } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Paysagiste Pléneuf-Val-André, Lamballe, Erquy — Terrasse & Clôture | Lemée Paysage',
  description: "Lemée Paysage : paysagiste à Pléneuf-Val-André, Lamballe et Erquy. Terrasse bois ou pierre, clôture aluminium, portail, aménagement jardin. ★★★★★ sur Google. Devis gratuit.",
  alternates: { canonical: SITE_URL },
};

// Vraies images du site lemee-paysage.fr
const WP = 'https://www.lemee-paysage.fr/wp-content/uploads';
const IMGS = {
  hero:       `${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-2.jpg`,
  terrasse1:  `${WP}/2018/02/Pleneuf-val-andre-paysage-terrasse-dallage-gres-3.jpg`,
  terrasse2:  `${WP}/2018/02/Pleneuf-val-andre-terasse-ipe-bois-exotique.jpg`,
  cloture1:   `${WP}/2018/02/Cloture-et-portail-aluminium-coullissant-amandiers-6.jpg`,
  cloture2:   `${WP}/2018/02/portail-aluminium-design-bicolore-clotalys.jpg`,
  maconnerie: `${WP}/2018/02/Lamballe-marche-pierre-bleu-vietnam-paysagiste.jpg`,
  vegetal:    `${WP}/2018/02/Erquy-amenagement-paysager-massif-traverses-ardoises.jpg`,
  bassin:     `${WP}/2018/02/val-andre-bassin-cascade-fontaine-terrasse-bois.jpg`,
  escalier:   `${WP}/2018/02/Dahouet-pleneuf-escalier-bois-paysager.jpg`,
  claustra:   `${WP}/2018/02/Claustra-aluminium-terrasse-clotalys-amandiers-4.jpg`,
};

const services = [
  { href:'/terrasse',            img:IMGS.terrasse1, alt:'Terrasse dallage grès à Pléneuf-Val-André', tag:'Terrasses',          title:'Terrasses bois & pierre',     desc:'Ipé, grès, dallage, pierre bleue... Nous créons des terrasses sur mesure durables et esthétiques à Pléneuf-Val-André, Erquy et Lamballe.' },
  { href:'/cloture',             img:IMGS.cloture1,  alt:'Clôture et portail aluminium à Lamballe',  tag:'Clôtures & Portails', title:'Clôtures & portails alu',      desc:'Portails coulissants, clôtures design, claustra aluminium. Des solutions sur mesure alliant sécurité et esthétique dans tout le littoral.' },
  { href:'/conception-creation', img:IMGS.vegetal,   alt:'Aménagement paysager à Erquy massifs',     tag:'Aménagement',         title:'Conception & Création',        desc:'Massifs végétaux, bassins, maçonnerie paysagère, allées. Conception 2D/3D et réalisation complète dans les Côtes-d\'Armor.' },
];

const gallery = [
  { img:IMGS.terrasse1,  alt:'Terrasse dallage grès Pléneuf-Val-André', tag:'Terrasse · Pléneuf' },
  { img:IMGS.cloture1,   alt:'Clôture portail aluminium Lamballe',      tag:'Clôture · Lamballe' },
  { img:IMGS.maconnerie, alt:'Escalier pierre bleue Vietnam Lamballe',  tag:'Maçonnerie · Lamballe' },
  { img:IMGS.bassin,     alt:'Bassin cascade terrasse bois Val-André',  tag:'Bassin · Val-André' },
  { img:IMGS.claustra,   alt:'Claustra aluminium terrasse Erquy',       tag:'Claustra · Erquy' },
  { img:IMGS.vegetal,    alt:'Massifs ardoises aménagement Erquy',      tag:'Végétal · Erquy' },
];

const zones = [
  { name:'Pléneuf-Val-André', href:'/paysagiste-pleneuf-val-andre', hot:true },
  { name:'Lamballe',          href:'/paysagiste-lamballe',          hot:true },
  { name:'Erquy',             href:'/paysagiste-erquy',             hot:true },
  { name:'Saint-Brieuc',      href:'/zones',                        hot:false },
  { name:'Dahouet',           href:'/zones',                        hot:false },
  { name:'Val-André',         href:'/zones',                        hot:false },
  { name:'Binic',             href:'/zones',                        hot:false },
  { name:'Yffiniac',          href:'/zones',                        hot:false },
];

export default function HomePage() {
  return (
    <>
      <ScrollRevealWrapper />

      {/* ── HERO ─────────────────────────────────── */}
      <section className="relative min-h-screen flex items-end pb-24 overflow-hidden" aria-label="Paysagiste Pléneuf-Val-André, Lamballe, Erquy">
        <div className="absolute inset-0">
          <Image src={IMGS.hero} alt="Terrasse dallage grès réalisée par Lemée Paysage à Pléneuf-Val-André" fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/15" />
        </div>

        {/* Pastille score Google */}
        <div className="absolute top-28 right-6 lg:right-10 bg-night/80 backdrop-blur-sm border border-lime/20 px-4 py-3 text-center hidden sm:block" aria-label="Note Google 5 étoiles">
          <div className="stars text-lg">★★★★★</div>
          <p className="font-sans text-[9px] tracking-widest text-lime uppercase mt-0.5">{AGGREGATE_RATING.reviewCount} avis Google</p>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="flex items-center gap-3 mb-5 animate-fade-in opacity-0" style={{animationDelay:'.2s',animationFillMode:'forwards'}}>
            <span className="w-8 h-px bg-lime" aria-hidden="true"/>
            <span className="label">Pléneuf-Val-André · Lamballe · Erquy</span>
          </div>

          <h1 className="font-display text-snow leading-[1.03] mb-6 max-w-3xl animate-fade-in opacity-0"
            style={{fontSize:'clamp(2.6rem,6vw,5.5rem)',animationDelay:'.35s',animationFillMode:'forwards'}}>
            Paysagiste expert<br />
            <span className="text-lime">terrasse · clôture</span><br />
            aménagement jardin
          </h1>

          <p className="font-body text-silver text-xl max-w-lg leading-relaxed mb-10 animate-fade-in opacity-0"
            style={{animationDelay:'.55s',animationFillMode:'forwards'}}>
            Lemée Paysage intervient à Pléneuf-Val-André, Lamballe, Erquy et tout le littoral breton.
            Devis gratuit sous 24h.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in opacity-0" style={{animationDelay:'.7s',animationFillMode:'forwards'}}>
            <Link href="/nous-contacter" className="btn-primary">
              Devis gratuit
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/realisations" className="btn-outline">Voir les réalisations</Link>
          </div>

          {/* Mots-clés SEO visibles — badges */}
          <div className="flex flex-wrap gap-2 mt-8 animate-fade-in opacity-0" style={{animationDelay:'.85s',animationFillMode:'forwards'}}>
            {['Terrasse bois & pierre','Clôture aluminium','Portail','Dallage','Bassin','Massifs végétaux'].map(k=>(
              <span key={k} className="font-sans text-[10px] tracking-wider bg-white/5 border border-white/10 text-silver px-3 py-1">{k}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────── */}
      <section className="border-y border-white/5 bg-night-mid py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[['10+','Années d\'expertise'],['200+','Jardins réalisés'],['5★','Note Google'],['200km','Zone d\'action']].map(([v,l],i)=>(
            <div key={l} className={`reveal delay-${i*100} text-center`}>
              <p className="stat-num">{v}</p>
              <p className="font-sans text-[10px] tracking-[0.3em] text-muted uppercase mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────── */}
      <section className="py-24 bg-night-mid" aria-label="Terrasse, clôture et aménagement paysager">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="reveal-left">
              <p className="label mb-3 lime-line">Nos spécialités</p>
              <h2 className="section-title">Terrasse · Clôture<br /><span className="text-lime">Aménagement paysager</span></h2>
            </div>
            <Link href="/nous-contacter" className="btn-outline reveal-right self-start">Devis gratuit</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.map((s,i)=>(
              <Link key={s.href} href={s.href} className={`card group reveal delay-${i*100}`}>
                <div className="img-zoom aspect-[4/3] relative overflow-hidden">
                  <Image src={s.img} alt={s.alt} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
                  <span className="absolute top-3 left-3 font-sans text-[9px] tracking-[0.3em] uppercase bg-lime text-night px-2.5 py-1">{s.tag}</span>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-snow text-2xl mb-2">{s.title}</h3>
                  <p className="font-body text-silver text-base leading-relaxed mb-5">{s.desc}</p>
                  <span className="font-sans text-[10px] tracking-[0.3em] text-lime uppercase flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                    Découvrir
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────── */}
      <section className="py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Maxime Lemée</p>
            <h2 className="section-title mb-6">Paysagiste passionné<br /><span className="text-lime">depuis plus de 10 ans</span></h2>
            <p className="body-text mb-4">Diplômé du Lycée horticole Saint-Ilan de Langueux, Maxime a forgé son expertise auprès des meilleurs paysagistes bretons. Spécialiste des terrasses, clôtures aluminium et aménagements paysagers à Pléneuf-Val-André, Lamballe et Erquy.</p>
            <blockquote className="styled my-7">
              «&nbsp;Mes valeurs&nbsp;: la rigueur, la qualité, le partage et le respect — de vous, et de la nature.&nbsp;»
            </blockquote>
            <p className="font-sans text-[10px] tracking-widest text-muted uppercase mb-8">— Maxime Lemée, fondateur</p>
            <Link href="/nous-contacter" className="btn-primary">Rencontrons-nous</Link>
          </div>
          <div className="reveal-right relative">
            <div className="img-zoom aspect-[4/3] relative overflow-hidden">
              <Image src={IMGS.escalier} alt="Réalisation Lemée Paysage — escalier bois paysager à Dahouet" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-lime/15 -z-10 hidden md:block" aria-hidden="true"/>
            <div className="absolute -left-5 bottom-8 bg-night border border-white/10 px-5 py-4 hidden md:block">
              <p className="stat-num text-4xl">5★</p>
              <p className="font-sans text-[9px] tracking-[0.3em] text-muted uppercase">sur Google</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ───────────────────────────────── */}
      <section className="py-24 bg-night-mid" aria-label="Réalisations terrasses et clôtures Bretagne">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="reveal-left">
              <p className="label mb-3 lime-line">Réalisations</p>
              <h2 className="section-title">Terrasses · Clôtures<br /><span className="text-lime">& Aménagements</span></h2>
            </div>
            <Link href="/realisations" className="font-sans text-[11px] tracking-widest text-silver hover:text-snow uppercase flex items-center gap-2 reveal-right">
              Tout voir <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[220px]">
            {gallery.map((g,i)=>(
              <div key={g.tag} className={`img-zoom group relative overflow-hidden reveal delay-${Math.min(i*80,300)} ${i===0?'md:col-span-2 md:row-span-2':''}`}>
                <Image src={g.img} alt={`${g.alt} — Lemée Paysage`} fill className="object-cover" sizes="(max-width:768px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-night/0 group-hover:bg-night/55 transition-all duration-500 flex items-end p-4">
                  <p className="font-sans text-[10px] tracking-widest text-lime uppercase translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">{g.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AVIS GOOGLE ───────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-10" aria-label="Avis clients Google — Lemée Paysage">
        <div className="text-center mb-14 reveal">
          <p className="label mb-3 lime-line-center">Avis Google vérifiés</p>
          <h2 className="section-title mb-4">
            <span className="text-lime">★★★★★</span> {AGGREGATE_RATING.ratingValue}/5
          </h2>
          <p className="font-sans text-muted text-sm tracking-wider">{AGGREGATE_RATING.reviewCount} avis sur Google · Pléneuf-Val-André · Lamballe · Erquy</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GOOGLE_REVIEWS.map((r,i)=>(
            <article key={r.author}
              className={`reveal delay-${Math.min(i*100,400)} bg-night-mid border border-white/5 p-7 hover:border-lime/20 transition-colors duration-300`}
              itemScope itemType="https://schema.org/Review">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5" aria-label={`${r.rating}/5 étoiles`}>
                  {Array.from({length:r.rating}).map((_,j)=><span key={j} className="text-lime text-sm" aria-hidden="true">★</span>)}
                </div>
                <span className="font-sans text-[9px] tracking-wider text-muted uppercase">{r.date}</span>
              </div>
              <blockquote itemProp="reviewBody">
                <p className="font-body text-silver text-lg italic leading-relaxed mb-5">&ldquo;{r.text}&rdquo;</p>
              </blockquote>
              <footer className="flex items-center justify-between">
                <div>
                  <p className="font-sans text-xs font-semibold text-snow" itemProp="author" itemScope itemType="https://schema.org/Person">
                    <span itemProp="name">{r.author}</span>
                  </p>
                  <p className="font-sans text-[9px] tracking-wider text-lime uppercase mt-0.5">{r.location}</p>
                </div>
                {/* Badge Google */}
                <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google" className="opacity-40">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </footer>
            </article>
          ))}
        </div>

        <div className="text-center mt-10 reveal">
          <a href="https://www.google.com/maps/search/Lemée+Paysage+Planguenoual" target="_blank" rel="noopener noreferrer"
            className="btn-outline">
            Voir tous les avis sur Google
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>
          </a>
        </div>
      </section>

      {/* ── ZONES SEO ─────────────────────────────── */}
      <section className="py-16 bg-night-mid border-y border-white/5" aria-label="Zones intervention paysagiste Bretagne">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="flex-shrink-0 reveal-left">
              <p className="label mb-2">Zones d'intervention</p>
              <h2 className="font-display text-snow text-2xl">Paysagiste à 200 km<br />autour de Planguenoual</h2>
            </div>
            <div className="w-px h-12 bg-white/10 hidden md:block" aria-hidden="true"/>
            <div className="flex flex-wrap gap-2 reveal-right">
              {zones.map(z=>(
                <Link key={z.name} href={z.href}
                  className={`city-badge ${z.hot?'border-lime/30 text-lime font-semibold':'hover:border-lime/30'}`}>
                  {z.hot && <span className="w-1.5 h-1.5 rounded-full bg-lime" aria-hidden="true"/>}
                  {z.name}
                </Link>
              ))}
              <Link href="/zones" className="city-badge border-white/10 hover:border-lime/30">+ Toutes les villes</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ─────────────────────────────── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={IMGS.terrasse2} alt="Terrasse ipé bois exotique Pléneuf-Val-André — Lemée Paysage" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-night/88"/>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center reveal">
          <p className="label mb-5 lime-line-center">Votre projet</p>
          <h2 className="section-title mb-5">
            Terrasse · Clôture · Jardin<br /><span className="text-lime">Devis gratuit sous 24h</span>
          </h2>
          <p className="body-text mb-10 max-w-lg mx-auto">Premier rendez-vous sans engagement. Nous intervenons à Pléneuf-Val-André, Lamballe, Erquy et dans toute la Bretagne.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/nous-contacter" className="btn-primary">
              Demander mon devis gratuit
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <a href={`tel:${PHONE.replace(/\s/g,'')}`} className="btn-outline">Appeler maintenant</a>
          </div>
        </div>
      </section>
    </>
  );
}
