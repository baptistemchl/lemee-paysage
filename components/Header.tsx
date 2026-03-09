'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { PHONE } from '@/lib/seo';

const nav = [
  { href:'/conception-creation', label:'Conception' },
  { href:'/terrasse',            label:'Terrasses' },
  { href:'/cloture',             label:'Clôtures' },
  { href:'/entretien',           label:'Entretien' },
  { href:'/realisations',        label:'Réalisations' },
];

export default function Header() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const pathname = usePathname();

  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>40);
    window.addEventListener('scroll',fn,{passive:true});
    return ()=>window.removeEventListener('scroll',fn);
  },[]);
  useEffect(()=>setMenuOpen(false),[pathname]);
  useEffect(()=>{ document.body.style.overflow=menuOpen?'hidden':''; return()=>{document.body.style.overflow=''}; },[menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-night/92 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
        }`}
        style={{ paddingTop:scrolled?'12px':'22px', paddingBottom:scrolled?'12px':'22px' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" aria-label="Lemée Paysage — Accueil" className="flex-shrink-0">
            <Image
              src="https://www.lemee-paysage.fr/wp-content/uploads/2016/12/logo-lemee-paysage-bd.png"
              alt="Logo Lemée Paysage — Paysagiste Bretagne"
              width={120} height={60}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
            {nav.map(l=>(
              <Link key={l.href} href={l.href}
                className={`relative font-sans text-[11px] tracking-[0.22em] uppercase transition-colors duration-200 ${
                  pathname===l.href ? 'text-lime' : 'text-silver hover:text-snow'
                }`}
                aria-current={pathname===l.href?'page':undefined}
              >
                {l.label}
                {pathname===l.href && <span className="absolute -bottom-1 left-0 w-full h-px bg-lime" />}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          <div className="hidden lg:flex items-center gap-5 flex-shrink-0">
            <a href={`tel:${PHONE.replace(/\s/g,'')}`}
              className="font-sans text-[11px] tracking-wider text-silver hover:text-lime transition-colors duration-200">
              {PHONE}
            </a>
            <Link href="/nous-contacter" className="btn-primary py-3 px-5 text-[10px]">
              Devis gratuit
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>

          {/* Burger */}
          <button className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={()=>setMenuOpen(!menuOpen)}
            aria-label={menuOpen?'Fermer':'Menu'} aria-expanded={menuOpen}>
            <span className={`block h-px bg-snow w-6 transition-all duration-300 ${menuOpen?'rotate-45 translate-y-[7px]':''}`}/>
            <span className={`block h-px bg-snow w-4 transition-all duration-300 ${menuOpen?'opacity-0 w-0':''}`}/>
            <span className={`block h-px bg-snow w-6 transition-all duration-300 ${menuOpen?'-rotate-45 -translate-y-[7px]':''}`}/>
          </button>
        </div>
      </header>

      {/* Menu mobile */}
      <div className={`fixed inset-0 z-40 bg-night flex flex-col transition-all duration-500 ${menuOpen?'opacity-100 pointer-events-auto':'opacity-0 pointer-events-none'}`} aria-hidden={!menuOpen}>
        <div className="pt-6 px-6 pb-5 border-b border-white/5 flex items-center">
          <Image src="https://www.lemee-paysage.fr/wp-content/uploads/2016/12/logo-lemee-paysage-bd.png" alt="Lemée Paysage" width={100} height={50} className="h-9 w-auto" />
        </div>
        <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
          {[{href:'/',label:'Accueil'},...nav,{href:'/nous-contacter',label:'Contact'}].map((l,i)=>(
            <Link key={l.href} href={l.href}
              className={`group flex items-center justify-between py-4 border-b border-white/5 transition-colors ${pathname===l.href?'text-lime':'text-pearl/80 hover:text-snow'}`}
              style={{transitionDelay:menuOpen?`${i*40}ms`:'0'}}>
              <span className="font-display text-2xl">{l.label}</span>
              <svg className="opacity-0 group-hover:opacity-100 transition-opacity" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          ))}
        </nav>
        <div className="px-8 pb-10 pt-5 border-t border-white/5">
          <a href={`tel:${PHONE.replace(/\s/g,'')}`} className="font-display text-2xl text-lime block mb-2">{PHONE}</a>
          <a href="mailto:contact@lemee-paysage.fr" className="font-sans text-[10px] tracking-widest text-muted uppercase">contact@lemee-paysage.fr</a>
        </div>
      </div>
    </>
  );
}
