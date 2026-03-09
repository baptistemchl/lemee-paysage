import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, AREA_SERVED } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';

export const metadata: Metadata = {
  title: 'Zones d\'intervention — Paysagiste Bretagne | Lemée Paysage',
  description: "Lemée Paysage intervient dans tout le littoral breton : Pléneuf-Val-André, Lamballe, Erquy, Saint-Brieuc, Dinan, Saint-Malo, Rennes. Paysagiste Côtes-d'Armor et Bretagne.",
  alternates: { canonical:`${SITE_URL}/zones` },
};

const priorityZones = [
  { name:'Pléneuf-Val-André', href:'/paysagiste-pleneuf-val-andre', highlight:true, desc:'Terrasse grès & ipé, clôture alu' },
  { name:'Lamballe',           href:'/paysagiste-lamballe',          highlight:true, desc:'Pierre bleue Vietnam, portail alu' },
  { name:'Erquy',              href:'/paysagiste-erquy',             highlight:true, desc:'Massifs ardoises, aménagement jardin' },
];

const allZones = [
  'Planguenoual','Saint-Brieuc','Yffiniac','Binic','Étables-sur-Mer',
  'Dahouet','Val-André','Langueux','Pordic','Trégomeur',
  'Dinan','Saint-Malo','Dinard','Cancale','Dol-de-Bretagne',
  'Rennes','Cesson-Sévigné','Pacé','Betton','Châteaubourg',
  'Guingamp','Paimpol','Lannion','Tréguier','Perros-Guirec',
  'Vannes','Auray','Lorient','Quimper','Brest',
];

export default function ZonesPage() {
  return (
    <>
      <ScrollRevealWrapper/>
      <section className="pt-36 pb-20 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14 reveal">
          <p className="label mb-4 lime-line-center">Zones d'intervention</p>
          <h1 className="section-title mb-5">Paysagiste dans toute<br /><span className="text-lime">la Bretagne</span></h1>
          <p className="body-text max-w-2xl mx-auto">
            Lemée Paysage intervient dans un rayon de 200 km autour de Planguenoual (22).
            Terrasse, clôture, aménagement jardin et entretien sur tout le littoral breton.
          </p>
        </div>

        {/* Villes prioritaires */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {priorityZones.map((z,i)=>(
            <Link key={z.name} href={z.href} className={`card group p-7 reveal delay-${i*100}`}>
              <span className="label mb-2 block">Paysagiste</span>
              <h2 className="font-display text-snow text-2xl mb-2 group-hover:text-lime transition-colors">{z.name}</h2>
              <p className="font-body text-silver text-sm mb-4">{z.desc}</p>
              <span className="font-sans text-[10px] tracking-wider text-lime uppercase flex items-center gap-2 group-hover:gap-4 transition-all">
                Voir la page
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </span>
            </Link>
          ))}
        </div>

        {/* Toutes les villes */}
        <div className="reveal">
          <h2 className="font-display text-snow text-2xl mb-6">Toutes nos zones de couverture</h2>
          <div className="flex flex-wrap gap-2">
            {allZones.map(z=>(
              <span key={z} className="city-badge cursor-default">{z}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-night-mid border-y border-white/5 text-center reveal">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="font-display text-snow text-3xl mb-4">Votre ville n'est pas listée ?</h2>
          <p className="body-text mb-8">Contactez-nous, nous intervenons probablement chez vous.</p>
          <Link href="/nous-contacter" className="btn-primary">Vérifier ma zone</Link>
        </div>
      </section>
    </>
  );
}
