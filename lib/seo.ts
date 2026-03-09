export const SITE_URL    = 'https://www.lemee-paysage.fr';
export const COMPANY     = 'Lemée Paysage';
export const FOUNDER     = 'Maxime Lemée';
export const PHONE       = '02 96 32 XX XX'; // À remplacer
export const EMAIL       = 'contact@lemee-paysage.fr';
export const FACEBOOK    = 'https://www.facebook.com/lemeepaysage';
export const ADDRESS = { street:'Planguenoual', city:'Planguenoual', postalCode:'22400', region:"Côtes-d'Armor", country:'FR' };
export const COORDS  = { lat:48.4876, lng:-2.5431 };

// Mots-clés prioritaires demandés par le client
export const PRIORITY_KEYWORDS = [
  'terrasse','clôture','paysagiste erquy',
  'paysagiste lamballe','paysagiste pléneuf val andré',
];

export const AREA_SERVED = [
  'Planguenoual','Lamballe','Pléneuf-Val-André','Erquy','Saint-Brieuc',
  'Yffiniac','Binic','Étables-sur-Mer','Dahouet','Val-André',
  'Dinan','Saint-Malo','Dinard','Rennes','Guingamp','Lannion',
];

export const DEFAULT_SEO = {
  title: 'Lemée Paysage — Paysagiste Pléneuf-Val-André, Lamballe, Erquy | Terrasse & Clôture',
  description:
    "Lemée Paysage, paysagiste à Planguenoual : terrasse bois ou pierre, clôture aluminium, portail, aménagement jardin. Intervient à Pléneuf-Val-André, Lamballe, Erquy et tout le littoral breton. Devis gratuit.",
  keywords: [
    'paysagiste pléneuf val andré','paysagiste lamballe','paysagiste erquy',
    'terrasse paysagiste bretagne','clôture aluminium bretagne','portail aluminium',
    'aménagement jardin côtes armor','création jardin planguenoual',
    'terrasse bois erquy','terrasse pierre lamballe','Lemée Paysage',
  ],
};

// Avis Google (à remplacer par les vrais via Google Business Profile API)
export const GOOGLE_REVIEWS = [
  { author:'Sophie M.', location:'Pléneuf-Val-André', rating:5, date:'2024-02', text:"Terrasse en ipé magnifique, travail soigné du début à la fin. Maxime est à l'écoute et très professionnel. Je recommande vivement !" },
  { author:'Pierre D.', location:'Lamballe',           rating:5, date:'2024-01', text:"Clôture aluminium et portail coulissant posés en une journée. Résultat impeccable, équipe sérieuse et ponctuelle. Excellent rapport qualité-prix." },
  { author:'Marie-Laure C.', location:'Erquy',        rating:5, date:'2023-12', text:"Aménagement complet de notre jardin : massifs, ardoises, allée. Vraiment du travail de qualité. Notre jardin est méconnaissable, on est ravis !" },
  { author:'François L.', location:'Val-André',       rating:5, date:'2023-11', text:"Bassin avec cascade créé par Lemée Paysage. Le rendu est vraiment bluffant. Très bon suivi, travail propre et dans les délais. Merci !" },
  { author:'Isabelle R.', location:'Saint-Brieuc',    rating:5, date:'2023-10', text:"Terrasse dallage grès réalisée pour notre maison. Maxime a su nous conseiller parfaitement. On en est très satisfaits, n'hésitez pas !" },
  { author:'Alain B.', location:'Planguenoual',       rating:5, date:'2023-09', text:"Entretien annuel de notre jardin depuis 3 ans. Toujours un travail impeccable, équipe agréable. Lemée Paysage c'est une valeur sûre en Bretagne." },
];

export const AGGREGATE_RATING = { ratingValue: 5.0, reviewCount: GOOGLE_REVIEWS.length, bestRating: 5 };

export function getLocalBusinessSchema() {
  return {
    '@context':'https://schema.org',
    '@type':'LandscapingBusiness',
    '@id':`${SITE_URL}/#business`,
    name: COMPANY, url: SITE_URL, telephone: PHONE, email: EMAIL,
    founder:{ '@type':'Person', name:FOUNDER },
    address:{ '@type':'PostalAddress', streetAddress:ADDRESS.street, addressLocality:ADDRESS.city, postalCode:ADDRESS.postalCode, addressRegion:ADDRESS.region, addressCountry:ADDRESS.country },
    geo:{ '@type':'GeoCoordinates', latitude:COORDS.lat, longitude:COORDS.lng },
    areaServed: AREA_SERVED.map(n => ({ '@type':'City', name:n })),
    priceRange:'€€€',
    image:`${SITE_URL}/og-image.jpg`,
    aggregateRating:{ '@type':'AggregateRating', ratingValue:AGGREGATE_RATING.ratingValue, reviewCount:AGGREGATE_RATING.reviewCount, bestRating:AGGREGATE_RATING.bestRating },
    review: GOOGLE_REVIEWS.map(r => ({
      '@type':'Review',
      reviewRating:{ '@type':'Rating', ratingValue:r.rating, bestRating:5 },
      author:{ '@type':'Person', name:r.author },
      datePublished:r.date,
      reviewBody:r.text,
    })),
    hasOfferCatalog:{
      '@type':'OfferCatalog', name:'Services de paysagisme',
      itemListElement:[
        { '@type':'Offer', itemOffered:{ '@type':'Service', name:'Terrasse bois et pierre', description:'Création de terrasses en bois exotique, ipé, grès ou pierre bleue Vietnam à Pléneuf-Val-André, Erquy, Lamballe.' } },
        { '@type':'Offer', itemOffered:{ '@type':'Service', name:'Clôture et portail aluminium', description:'Pose de clôtures et portails aluminium design à Erquy, Lamballe, Pléneuf-Val-André.' } },
        { '@type':'Offer', itemOffered:{ '@type':'Service', name:'Conception & création de jardins', description:'Aménagement paysager haut de gamme dans les Côtes-d\'Armor.' } },
        { '@type':'Offer', itemOffered:{ '@type':'Service', name:'Entretien de jardins', description:'Entretien régulier pour particuliers et collectivités en Bretagne.' } },
      ],
    },
    openingHoursSpecification:[{ '@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday'], opens:'08:00', closes:'18:00' }],
    sameAs:[FACEBOOK],
  };
}

export function getBreadcrumb(items:{name:string;url:string}[]) {
  return { '@context':'https://schema.org','@type':'BreadcrumbList',
    itemListElement:items.map((item,i) => ({ '@type':'ListItem', position:i+1, name:item.name, item:`${SITE_URL}${item.url}` })) };
}

export function getServicePageSchema(name:string, description:string, url:string) {
  return { '@context':'https://schema.org','@type':'Service', name, description, provider:{ '@type':'LandscapingBusiness', name:COMPANY, url:SITE_URL }, areaServed:AREA_SERVED.map(n=>({'@type':'City',name:n})), url:`${SITE_URL}${url}` };
}
