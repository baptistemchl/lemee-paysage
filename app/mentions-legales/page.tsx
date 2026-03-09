import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/seo';
export const metadata: Metadata = { title:'Mentions légales | Lemée Paysage', alternates:{ canonical:`${SITE_URL}/mentions-legales` } };
export default function Page() {
  return (
    <article className="pt-36 pb-24 max-w-3xl mx-auto px-6">
      <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-10">
        <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
        <span>›</span><span className="text-lime">Mentions légales</span>
      </nav>
      <h1 className="font-display text-snow text-4xl mb-8">Mentions légales</h1>
      <div className="font-body text-silver text-lg space-y-6 leading-relaxed">
        <section><h2 className="font-sans text-lime text-xs uppercase tracking-widest mb-3">Éditeur du site</h2>
          <p>Lemée Paysage — Maxime Lemée<br/>Planguenoual, 22400 — Côtes-d'Armor<br/>SIRET : À compléter<br/>Téléphone : À compléter<br/>Email : contact@lemee-paysage.fr</p></section>
        <section><h2 className="font-sans text-lime text-xs uppercase tracking-widest mb-3">Hébergement</h2>
          <p>Vercel Inc., 340 Pine Street Suite 701, San Francisco, CA 94104 — États-Unis</p></section>
        <section><h2 className="font-sans text-lime text-xs uppercase tracking-widest mb-3">Propriété intellectuelle</h2>
          <p>L'ensemble du contenu de ce site est la propriété exclusive de Lemée Paysage. Toute reproduction est interdite sans autorisation.</p></section>
      </div>
    </article>
  );
}
