import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Briefcase, GraduationCap, Banknote, Sparkles, FileText, Lightbulb, ArrowRight, Clock, BarChart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { trainingPrograms } from './training/data';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  return (
    <div>
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
        <Image 
          src="/images/hero-background.jpg" 
          alt="Happy diverse people working together"
          fill={true}
          style={{objectFit: "cover"}}
          className="absolute z-0"
          data-ai-hint="happy diverse people"
        />
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="relative z-20 container mx-auto px-4 md:px-6">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
            Trouvez votre voie, financez votre avenir.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
            AIDEEMPLOI Connect est votre allié pour l'emploi, la formation continue et l'accès au micro-crédit.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/jobs">Explorer les offres</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/training">Nos formations</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Nos Services</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              Nous offrons un écosystème complet pour booster votre carrière et vos projets.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={Briefcase} 
              title="Offres d'emploi" 
              description="Accédez à des centaines d'offres exclusives auprès de nos entreprises partenaires." 
              href="/jobs" 
            />
            <ServiceCard 
              icon={GraduationCap} 
              title="Formations Professionnelles" 
              description="Développez vos compétences avec nos programmes de formation certifiants." 
              href="/training"
            />
            <ServiceCard 
              icon={Banknote} 
              title="Micro-finance" 
              description="Obtenez le financement nécessaire pour lancer ou développer votre projet." 
              href="/micro-finance" 
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
             <h2 className="font-headline text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
              <Sparkles className="text-primary" />
              Nos Outils IA
             </h2>
             <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              Profitez de l'intelligence artificielle pour optimiser votre recherche d'emploi.
             </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <AiToolCard 
              icon={FileText} 
              title="Analyse de CV" 
              description="Recevez une analyse instantanée et des conseils pour améliorer votre CV." 
              href="/tools/resume-feedback"
            />
            <AiToolCard 
              icon={Lightbulb} 
              title="Recommandations Personnalisées" 
              description="Obtenez des suggestions de postes et de formations adaptées à votre profil." 
              href="/tools/recommendations" 
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Nos Formations Populaires</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              Découvrez les formations les plus prisées pour développer vos compétences.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.slice(0, 3).map((program) => (
              <Card key={program.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                    <div className="relative h-48 w-full mb-4">
                        <Image src={program.image} alt={program.title} fill style={{objectFit: 'cover'}} className="rounded-t-md" />
                    </div>
                    <Badge variant="secondary" className="w-fit">{program.category}</Badge>
                    <CardTitle className="font-headline text-xl pt-2">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground line-clamp-3">{program.description}</p>
                     <div className="mt-4 flex flex-col space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" /> Durée: {program.duration}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <BarChart className="h-4 w-4 text-primary" /> Niveau: {program.level}
                      </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                      <Link href={`/training/${program.id}`}>Plus de détails <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
           <div className="mt-12 text-center">
                <Button asChild size="lg" variant="outline">
                    <Link href="/training">Voir toutes les formations</Link>
                </Button>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
            <div className="bg-card p-8 rounded-lg shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h2 className="font-headline text-3xl font-bold">Découvrez ONG AIDEEMPLOI</h2>
                    <p className="mt-2 text-muted-foreground max-w-xl">
                        Apprenez-en plus sur notre mission, nos valeurs et l'impact que nous avons sur la communauté.
                    </p>
                </div>
                <Button asChild size="lg">
                    <Link href="/about">À Propos de Nous <ArrowRight className="ml-2" /></Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon: Icon, title, description, href }: { icon: React.ElementType, title: string, description: string, href: string }) {
  return (
    <Card className="text-center hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
      <CardHeader>
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
            <Icon className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="font-headline text-2xl pt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
        <Button asChild variant="link" className="mt-4 text-primary font-bold">
          <Link href={href}>En savoir plus <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function AiToolCard({ icon: Icon, title, description, href }: { icon: React.ElementType, title: string, description: string, href: string }) {
    return (
        <Link href={href} className="block group">
            <Card className="h-full transition-all duration-300 group-hover:border-primary group-hover:shadow-xl group-hover:-translate-y-2">
                <CardHeader className="flex-row items-center gap-4">
                    <Icon className="h-8 w-8 text-primary" />
                    <CardTitle className="font-headline text-2xl">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{description}</p>
                </CardContent>
            </Card>
        </Link>
    )
}
