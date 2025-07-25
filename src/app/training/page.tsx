import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Tag, BarChart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const trainingPrograms = [
  {
    title: "Certification en Gestion de Projet (PMP)",
    category: "Management",
    duration: "6 semaines",
    level: "Avancé",
    description: "Maîtrisez les standards internationaux de la gestion de projet et préparez la certification PMP."
  },
  {
    title: "Développement Web et Mobile",
    category: "Informatique",
    duration: "12 semaines",
    level: "Débutant",
    description: "Apprenez à créer des sites web et des applications mobiles de A à Z avec les technologies les plus demandées."
  },
  {
    title: "Marketing Digital & E-commerce",
    category: "Marketing",
    duration: "8 semaines",
    level: "Intermédiaire",
    description: "Devenez un expert du marketing en ligne, des réseaux sociaux à la publicité payante."
  },
  {
    title: "Comptabilité et Finance d'Entreprise",
    category: "Finance",
    duration: "10 semaines",
    level: "Intermédiaire",
    description: "Approfondissez vos connaissances en comptabilité analytique, contrôle de gestion et fiscalité."
  },
  {
    title: "Création et Gestion d'entreprise",
    category: "Entrepreneuriat",
    duration: "4 semaines",
    level: "Débutant",
    description: "Acquérez les compétences essentielles pour lancer et piloter votre propre entreprise avec succès."
  },
  {
    title: "Anglais Professionnel des Affaires",
    category: "Langues",
    duration: "12 semaines",
    level: "Tous niveaux",
    description: "Améliorez votre aisance en anglais dans un contexte professionnel pour booster votre carrière."
  },
];

export default function TrainingPage() {
  return (
    <>
      <PageHeader
        title="Développez vos compétences"
        description="Explorez nos programmes de formation pour acquérir les compétences les plus recherchées sur le marché du travail."
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainingPrograms.map((program, index) => (
            <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">{program.category}</Badge>
                <CardTitle className="font-headline text-xl">{program.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{program.description}</p>
                <div className="space-y-2 text-sm">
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
                  <Link href="#">Plus de détails <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
