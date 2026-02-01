import Link from 'next/link';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

export function Footer() {
  return (
    <footer className="bg-muted/50 text-muted-foreground">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="flex flex-col items-start gap-4 col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Image src={placeholderImages.logo.src} alt="AIDEEMPLOI Connect Logo" width={placeholderImages.logo.width} height={placeholderImages.logo.height} />
              <span className="font-headline text-xl font-bold text-primary">AIDEEMPLOI Connect</span>
            </Link>
            <p className="text-sm">Votre partenaire pour l'emploi, la formation et le micro-crédit.</p>
          </div>
          <div>
            <h4 className="font-headline text-base font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/jobs" className="hover:text-primary transition-colors">Emplois</Link></li>
              <li><Link href="/training" className="hover:text-primary transition-colors">Formations</Link></li>
              <li><Link href="/micro-finance" className="hover:text-primary transition-colors">Micro-finance</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">À propos</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-base font-semibold text-foreground mb-4">Outils IA</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tools/resume-feedback" className="hover:text-primary transition-colors">Analyse de CV</Link></li>
              <li><Link href="/tools/recommendations" className="hover:text-primary transition-colors">Recommandations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-base font-semibold text-foreground mb-4">Légal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Politique de confidentialité</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Conditions d'utilisation</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ONG AIDEEMPLOI. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
