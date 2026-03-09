import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_URL, getBreadcrumb } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Entretien de jardins — Taille haie, tonte, désherbage | Lemée Paysage Bretagne',
  description: "Lemée Paysage : entretien de jardins toute l'année en Bretagne. Taille de haies, tonte pelouse, désherbage, plantations saisonnières. Contrats d'entretien sur mesure. Devis gratuit.",
  alternates: { canonical:`${SITE_URL}/entretien` },
};

const WP = 'https://www.lemee-paysage.fr/wp-content/uploads';

export default function EntretienPage() {
  const bc = getBreadcrumb([{name:'Accueil',url:'/'},{name:'Entretien',url:'/entretien'}]);
  return (
    <>
      <ScrollRevealWrapper/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(bc) }}/>

      <section className="relative pt-32 pb-20 min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <Image src={`${WP}/2015/03/v9.jpg`} alt="Entretien jardin Lemée Paysage Bretagne" fill priority className="object-cover" sizes="100vw"/>
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 to-night/40"/>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
          <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-8">
            <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
            <span>›</span>
            <span className="text-lime" aria-current="page">Entretien</span>
          </nav>
          <p className="label mb-4">Entretien de jardins</p>
          <h1 className="font-display text-snow leading-[1.03] mb-6" style={{fontSize:'clamp(2.4rem,5vw,4.5rem)'}}>
            Entretien de jardin<br /><span className="text-lime">toute l&apos;année en Bretagne</span>
          </h1>
          <p className="font-body text-silver text-xl max-w-xl leading-relaxed mb-8">
            Taille de haies, tonte, désherbage, plantations saisonnières. Contrats d'entretien sur mesure
            pour particuliers et collectivités à Pléneuf-Val-André, Erquy, Lamballe.
          </p>
          <Link href="/nous-contacter" className="btn-primary">
            Devis entretien gratuit
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Nos prestations d'entretien</p>
            <h2 className="section-title mb-5">Votre jardin entretenu<br /><span className="text-lime">toutes les saisons</span></h2>
            <p className="body-text mb-6">Nous proposons des contrats d'entretien annuels adaptés à votre jardin et votre budget, avec des interventions régulières tout au long de l'année.</p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['Taille de haies','Tonte pelouse','Désherbage','Taille arbustes','Plantations saisonnières','Ramassage feuilles','Soins arbres','Traitement maladies'].map(p=>(
                <div key={p} className="flex items-center gap-2 bg-night-mid border border-white/5 p-3">
                  <span className="text-lime text-sm">✓</span>
                  <span className="font-sans text-xs text-silver">{p}</span>
                </div>
              ))}
            </div>
            <Link href="/nous-contacter" className="btn-primary">Contrat d'entretien</Link>
          </div>
          <div className="reveal-right grid grid-cols-2 gap-3">
            {[
              {src:`${WP}/2015/03/v9.jpg`, alt:'Entretien végétal jardin'},
              {src:`${WP}/2015/03/v8.jpg`, alt:'Massif entretenu'},
              {src:`${WP}/2018/02/Erquy-amenagement-paysager-massif-traverses-ardoises-2.jpg`, alt:'Massif ardoises entretenu Erquy'},
              {src:`${WP}/2015/03/v7.jpg`, alt:'Jardin entretenu Bretagne'},
            ].map((img,i)=>(
              <div key={i} className="img-zoom aspect-[4/3] relative overflow-hidden">
                <Image src={img.src} alt={`${img.alt} — Lemée Paysage`} fill className="object-cover" sizes="25vw"/>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-night-mid border-y border-white/5 text-center reveal">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-display text-snow text-3xl mb-4">Contrat d'entretien sur mesure</h2>
          <p className="body-text mb-8">Un seul interlocuteur pour tout votre entretien, toute l'année.</p>
          <Link href="/nous-contacter" className="btn-primary">Demander mon devis</Link>
        </div>
      </section>
    </>
  );
}
