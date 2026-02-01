import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Briefcase, Award } from 'lucide-react';
import Image from 'next/image';
import { PageHeader } from '@/components/page-header';
import placeholderImages from '@/lib/placeholder-images.json';

const stats = [
  { icon: Users, value: '5,000+', label: 'Personnes aidées' },
  { icon: Briefcase, value: '1,200+', label: 'Placements réussis' },
  { icon: Award, value: '300+', label: 'Programmes de formation' },
];

const successStories = [
    { name: 'Amina K.', story: 'Grâce à AIDEEMPLOI, j\'ai trouvé un travail qui correspond à mes compétences et j\'ai pu suivre une formation pour évoluer. Un grand merci !'},
    { name: 'Moussa D.', story: 'Le programme de micro-finance m\'a permis de lancer ma petite entreprise. C\'est une opportunité qui a changé ma vie.'},
    { name: 'Fatou B.', story: 'L\'analyse de mon CV m\'a ouvert les yeux sur des améliorations simples mais efficaces. J\'ai décroché des entretiens bien plus vite.'},
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Notre Mission"
        description="ONG AIDEEMPLOI se consacre à l'autonomisation des individus en leur fournissant les outils, les ressources et les opportunités nécessaires pour réussir professionnellement et financièrement."
      />

      <div className="container mx-auto px-4 py-12 md:px-6">
        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat) => (
                  <Card key={stat.label} className="text-center shadow-md">
                      <CardHeader>
                          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                            <stat.icon className="h-8 w-8 text-primary" />
                          </div>
                      </CardHeader>
                      <CardContent>
                          <p className="text-4xl font-bold font-headline">{stat.value}</p>
                          <p className="text-muted-foreground mt-2">{stat.label}</p>
                      </CardContent>
                  </Card>
              ))}
          </div>
        </section>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-headline text-3xl font-bold">Qui Sommes-Nous ?</h2>
            <p className="mt-4 text-muted-foreground">
              Fondée en 2010, ONG AIDEEMPLOI est une organisation non gouvernementale qui lutte contre le chômage et la précarité. Nous croyons que l'accès à un emploi décent, une formation pertinente et un soutien financier sont les piliers d'une société prospère et équitable.
              <br/><br/>
              Notre équipe est composée d'experts en ressources humaines, de formateurs professionnels et de spécialistes de la finance, tous unis par la même passion : créer un impact positif et durable dans la vie des gens.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg aspect-video">
             <Image src={placeholderImages.aboutTeam.src} alt="Team members of ONG AIDEEMPLOI" width={placeholderImages.aboutTeam.width} height={placeholderImages.aboutTeam.height} className="w-full h-full object-cover" data-ai-hint={placeholderImages.aboutTeam.hint} />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-headline text-3xl font-bold text-center">Histoires de Réussite</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              {successStories.map((story) => (
                  <Card key={story.name} className="flex flex-col">
                      <CardHeader>
                          <CardTitle className="font-body text-lg">{story.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                          <p className="text-muted-foreground italic">"{story.story}"</p>
                      </CardContent>
                  </Card>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
