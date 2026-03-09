import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { DEFAULT_SEO, SITE_URL, getLocalBusinessSchema } from '@/lib/seo';

const playfair  = Playfair_Display({ subsets:['latin'], variable:'--font-playfair', display:'swap', weight:['400','500','600','700','800'] });
const cormorant = Cormorant_Garamond({ subsets:['latin'], variable:'--font-cormorant', display:'swap', weight:['300','400','500','600'], style:['normal','italic'] });
const inter     = Inter({ subsets:['latin'], variable:'--font-inter', display:'swap', weight:['400','500','600'] });

export const viewport: Viewport = { width:'device-width', initialScale:1, themeColor:'#0C1A0E' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:       { default:DEFAULT_SEO.title, template:'%s | Lemée Paysage' },
  description:  DEFAULT_SEO.description,
  keywords:     DEFAULT_SEO.keywords,
  authors:     [{ name:'Maxime Lemée', url:SITE_URL }],
  robots:      { index:true, follow:true, googleBot:{ index:true, follow:true, 'max-image-preview':'large', 'max-snippet':-1 } },
  openGraph:   { type:'website', locale:'fr_FR', url:SITE_URL, siteName:'Lemée Paysage', title:DEFAULT_SEO.title, description:DEFAULT_SEO.description, images:[{ url:'/og-image.jpg', width:1200, height:630, alt:'Lemée Paysage — Paysagiste Bretagne' }] },
  twitter:     { card:'summary_large_image', title:DEFAULT_SEO.title, description:DEFAULT_SEO.description },
  alternates:  { canonical:SITE_URL },
  verification:{ google:'VOTRE_CODE_SEARCH_CONSOLE' },
};

export default function RootLayout({ children }:{ children:React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(getLocalBusinessSchema()) }} />
      </head>
      <body className="bg-night text-pearl antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
