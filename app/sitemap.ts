import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { url: SITE_URL,                                        priority: 1.0,  changeFreq: 'weekly'  as const },
    { url: `${SITE_URL}/terrasse`,                          priority: 0.95, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/cloture`,                           priority: 0.95, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/paysagiste-pleneuf-val-andre`,      priority: 0.95, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/paysagiste-lamballe`,               priority: 0.95, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/paysagiste-erquy`,                  priority: 0.95, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/conception-creation`,               priority: 0.85, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/entretien`,                         priority: 0.80, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/realisations`,                      priority: 0.85, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/zones`,                             priority: 0.80, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/nous-contacter`,                    priority: 0.90, changeFreq: 'monthly' as const },
    { url: `${SITE_URL}/mentions-legales`,                  priority: 0.20, changeFreq: 'yearly'  as const },
    { url: `${SITE_URL}/politique-confidentialite`,         priority: 0.20, changeFreq: 'yearly'  as const },
  ];
  return pages.map(p => ({ url: p.url, lastModified: now, changeFrequency: p.changeFreq, priority: p.priority }));
}
