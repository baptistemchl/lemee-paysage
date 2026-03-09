/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol:'https', hostname:'www.lemee-paysage.fr' },
      { protocol:'http',  hostname:'www.lemee-paysage.fr' },
    ],
  },
  async headers() {
    return [{
      source:'/(.*)',
      headers:[
        { key:'X-Frame-Options', value:'SAMEORIGIN' },
        { key:'X-Content-Type-Options', value:'nosniff' },
        { key:'Referrer-Policy', value:'strict-origin-when-cross-origin' },
      ],
    }];
  },
  async redirects() {
    return [
      { source:'/realisation',        destination:'/realisations',  permanent:true },
      { source:'/conception-creation_old', destination:'/conception-creation', permanent:true },
    ];
  },
};
module.exports = nextConfig;
