import Link from 'next/link';
import Image from 'next/image';
import { PHONE, EMAIL, ADDRESS, FACEBOOK } from '@/lib/seo';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night-mid border-t border-white/5" role="contentinfo">

      {/* CTA Banner */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="label mb-2">Prêt à démarrer ?</p>
            <h2 className="font-display text-snow text-2xl md:text-3xl">Terrasse · Clôture · Aménagement jardin</h2>
            <p className="font-body text-silver mt-1">Devis gratuit sous 24h · Pléneuf-Val-André · Erquy · Lamballe</p>
          </div>
          <Link href="/nous-contacter" className="btn-primary whitespace-nowrap flex-shrink-0">
            Devis gratuit
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <Image
            src="https://www.lemee-paysage.fr/wp-content/uploads/2016/12/logo-lemee-paysage-bd.png"
            alt="Logo Lemée Paysage — Paysagiste Bretagne"
            width={130} height={65} className="h-12 w-auto object-contain mb-5"
          />
          <p className="font-body text-silver leading-relaxed text-base mb-5">
            Paysagiste expert basé à Planguenoual. Spécialiste terrasse, clôture et aménagement paysager
            à Pléneuf-Val-André, Erquy et Lamballe.
          </p>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted hover:text-lime transition-colors font-sans text-xs tracking-wider">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            Facebook
          </a>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-sans text-[9px] tracking-[0.4em] text-lime uppercase mb-5">Nos services</h3>
          <ul className="flex flex-col gap-3">
            {[
              ['/terrasse',            'Terrasses bois & pierre'],
              ['/cloture',             'Clôtures & portails alu'],
              ['/conception-creation', 'Conception & création'],
              ['/entretien',           'Entretien de jardins'],
              ['/realisations',        'Nos réalisations'],
              ['/nous-contacter',      'Devis gratuit'],
            ].map(([href,label]) => (
              <li key={href}>
                <Link href={href} className="font-body text-silver hover:text-snow transition-colors text-base flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-3 h-px bg-lime transition-all duration-200" aria-hidden="true"/>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Zones SEO */}
        <div>
          <h3 className="font-sans text-[9px] tracking-[0.4em] text-lime uppercase mb-5">Zones d&apos;intervention</h3>
          <ul className="flex flex-col gap-2">
            {[
              ['/paysagiste-pleneuf-val-andre', 'Pléneuf-Val-André'],
              ['/paysagiste-lamballe',          'Lamballe'],
              ['/paysagiste-erquy',             'Erquy'],
              ['/zones',                        'Saint-Brieuc'],
              ['/zones',                        'Dahouet · Val-André'],
              ['/zones',                        'Dinan · Saint-Malo'],
            ].map(([href,label]) => (
              <li key={label}>
                <Link href={href} className="font-body text-silver hover:text-lime transition-colors text-base">{label}</Link>
              </li>
            ))}
            <li><Link href="/zones" className="font-sans text-[10px] tracking-wider text-lime hover:text-lime-light">→ Toutes les villes</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-sans text-[9px] tracking-[0.4em] text-lime uppercase mb-5">Contact</h3>
          <address className="not-italic flex flex-col gap-5">
            <div>
              <p className="font-sans text-[9px] text-muted uppercase tracking-widest mb-1">Téléphone</p>
              <a href={`tel:${PHONE.replace(/\s/g,'')}`} className="font-display text-xl text-snow hover:text-lime transition-colors">{PHONE}</a>
            </div>
            <div>
              <p className="font-sans text-[9px] text-muted uppercase tracking-widest mb-1">Email</p>
              <a href={`mailto:${EMAIL}`} className="font-body text-silver hover:text-snow transition-colors">{EMAIL}</a>
            </div>
            <div>
              <p className="font-sans text-[9px] text-muted uppercase tracking-widest mb-1">Localisation</p>
              <p className="font-body text-silver">{ADDRESS.city}<br />{ADDRESS.postalCode} — {ADDRESS.region}</p>
            </div>
            <div>
              <p className="font-sans text-[9px] text-muted uppercase tracking-widest mb-1">Horaires</p>
              <p className="font-body text-silver">Lun – Ven : 08h – 18h</p>
            </div>
          </address>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-sans text-[10px] text-muted">
            © {year} Lemée Paysage · Paysagiste Pléneuf-Val-André · Lamballe · Erquy — Tous droits réservés
          </p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="font-sans text-[10px] text-muted hover:text-silver transition-colors">Mentions légales</Link>
            <Link href="/politique-confidentialite" className="font-sans text-[10px] text-muted hover:text-silver transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
