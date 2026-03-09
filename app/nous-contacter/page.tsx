import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, PHONE, EMAIL, ADDRESS } from '@/lib/seo';
import ScrollRevealWrapper from '@/components/ScrollRevealWrapper';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Devis gratuit — Paysagiste Pléneuf-Val-André, Lamballe, Erquy | Lemée Paysage',
  description: "Demandez votre devis gratuit à Lemée Paysage : terrasse, clôture, aménagement jardin à Pléneuf-Val-André, Lamballe, Erquy. Réponse sous 24h.",
  alternates: { canonical:`${SITE_URL}/nous-contacter` },
};

export default function ContactPage() {
  return (
    <>
      <ScrollRevealWrapper/>
      <section className="pt-36 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
        <nav className="flex items-center gap-2 font-sans text-xs text-muted mb-10">
          <Link href="/" className="hover:text-lime transition-colors">Accueil</Link>
          <span>›</span>
          <span className="text-lime" aria-current="page">Devis gratuit</span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="reveal-left">
            <p className="label mb-4 lime-line">Contact</p>
            <h1 className="section-title mb-5">Devis gratuit<br /><span className="text-lime">sous 24h</span></h1>
            <p className="body-text mb-8">Décrivez votre projet — terrasse, clôture, aménagement jardin — et nous vous répondons rapidement pour organiser une visite gratuite.</p>
            <div className="flex flex-col gap-5 mb-8">
              <a href={`tel:${PHONE.replace(/\s/g,'')}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-lime/30 flex items-center justify-center group-hover:bg-lime/10 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-lime"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.49 2 2 0 0 1 3.59 1.31h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <p className="font-sans text-[9px] text-muted uppercase tracking-widest">Téléphone</p>
                  <p className="font-display text-snow text-xl group-hover:text-lime transition-colors">{PHONE}</p>
                </div>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-lime/30 flex items-center justify-center group-hover:bg-lime/10 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-lime"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <p className="font-sans text-[9px] text-muted uppercase tracking-widest">Email</p>
                  <p className="font-body text-snow text-lg group-hover:text-lime transition-colors">{EMAIL}</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-lime/30 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-lime"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <p className="font-sans text-[9px] text-muted uppercase tracking-widest">Localisation</p>
                  <p className="font-body text-silver">{ADDRESS.city}, {ADDRESS.postalCode} — {ADDRESS.region}</p>
                </div>
              </div>
            </div>
            <div className="bg-night-mid border border-lime/20 p-5">
              <p className="font-sans text-[9px] text-lime uppercase tracking-widest mb-2">⚡ Réponse rapide</p>
              <p className="font-body text-silver">Nous vous répondons sous 24h ouvrées et proposons un rendez-vous gratuit sur votre terrain.</p>
            </div>
          </div>
          <div className="reveal-right">
            <ContactForm/>
          </div>
        </div>
      </section>
    </>
  );
}
