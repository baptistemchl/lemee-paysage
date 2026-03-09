import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/seo';
export const metadata: Metadata = { title:'Politique de confidentialité | Lemée Paysage', alternates:{ canonical:`${SITE_URL}/politique-confidentialite` } };
export default function Page() {
  return (
    <article className="pt-36 pb-24 max-w-3xl mx-auto px-6">
      <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-10">
        <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
        <span>›</span><span className="text-lime">Confidentialité</span>
      </nav>
      <h1 className="font-display text-snow text-4xl mb-8">Politique de confidentialité</h1>
      <div className="font-body text-silver text-lg space-y-6 leading-relaxed">
        <section><h2 className="font-sans text-lime text-xs uppercase tracking-widest mb-3">Données collectées</h2>
          <p>Lors de votre demande de devis, nous collectons votre nom, email, téléphone et ville uniquement pour traiter votre demande.</p></section>
        <section><h2 className="font-sans text-lime text-xs uppercase tracking-widest mb-3">Vos droits</h2>
          <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Contactez-nous à contact@lemee-paysage.fr.</p></section>
        <section><h2 className="font-sans text-lime text-xs uppercase tracking-widest mb-3">Cookies</h2>
          <p>Ce site n'utilise pas de cookies tiers à des fins publicitaires.</p></section>
      </div>
    </article>
  );
}
