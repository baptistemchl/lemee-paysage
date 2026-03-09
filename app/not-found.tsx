import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p className="font-sans text-lime text-[10px] tracking-[0.4em] uppercase mb-4">Erreur 404</p>
      <h1 className="font-display text-snow text-5xl mb-4">Page introuvable</h1>
      <p className="font-body text-silver text-xl mb-8">Cette page n'existe pas ou a été déplacée.</p>
      <Link href="/" className="btn-primary">Retour à l'accueil</Link>
    </div>
  );
}
