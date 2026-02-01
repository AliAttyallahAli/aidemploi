import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, FileText, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import placeholderImages from '@/lib/placeholder-images.json';

const eligibilityCriteria = [
  "Être porteur d'un projet de création ou de développement d'entreprise.",
  "Avoir un plan d'affaires solide et viable.",
  "Démontrer une capacité de remboursement.",
  "Résider dans une zone d'intervention de l'ONG."
];

export default function MicroFinancePage() {
  return (
    <>
      <PageHeader
        title="Donnez vie à vos projets"
        description="Notre programme de micro-finance est conçu pour soutenir les entrepreneurs et les petites entreprises."
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <h2 className="font-headline text-3xl font-bold">Notre Programme de Micro-finance</h2>
            <p className="mt-4 text-muted-foreground">
              Nous croyons au potentiel de chaque entrepreneur. C'est pourquoi nous offrons des micro-crédits à des taux avantageux pour vous aider à démarrer ou à développer votre activité. Au-delà du financement, nous proposons un accompagnement personnalisé pour garantir la pérennité de votre projet.
            </p>
            
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Critères d'Éligibilité</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {eligibilityCriteria.map((criterion, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <span>{criterion}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <h3 className="font-headline text-2xl font-bold mt-12">Processus de Candidature</h3>
            <Accordion type="single" collapsible className="w-full mt-4">
              <AccordionItem value="item-1">
                <AccordionTrigger className="font-bold">Étape 1 : Prise de contact</AccordionTrigger>
                <AccordionContent>
                  Contactez notre bureau le plus proche ou remplissez le formulaire en ligne pour manifester votre intérêt. Un conseiller vous sera attitré pour discuter de votre projet.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="font-bold">Étape 2 : Dépôt du dossier</AccordionTrigger>
                <AccordionContent>
                  Soumettez votre dossier de candidature complet, incluant votre plan d'affaires, vos prévisions financières et les documents administratifs requis.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="font-bold">Étape 3 : Évaluation du projet</AccordionTrigger>
                <AccordionContent>
                  Notre comité d'experts étudiera votre dossier pour évaluer la viabilité et l'impact de votre projet. Vous pourriez être invité à un entretien pour présenter votre projet.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="font-bold">Étape 4 : Décision et Déblocage des fonds</AccordionTrigger>
                <AccordionContent>
                  Si votre projet est approuvé, vous signerez une convention de prêt et les fonds seront débloqués. Vous bénéficierez ensuite d'un suivi régulier de la part de votre conseiller.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="lg:col-span-2">
            <Card className="sticky top-24 shadow-lg">
                <Image src={placeholderImages.microFinance.src} alt="Entrepreneur receiving a loan" width={placeholderImages.microFinance.width} height={placeholderImages.microFinance.height} className="rounded-t-lg object-cover w-full h-auto" data-ai-hint={placeholderImages.microFinance.hint} />
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Prêt à vous lancer ?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Téléchargez notre guide de candidature pour préparer votre dossier et mettez toutes les chances de votre côté.
                </p>
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-4">
                <Button asChild className="w-full">
                  <Link href="#">
                    <FileText className="mr-2 h-4 w-4" /> Télécharger le guide
                  </Link>
                </Button>
                 <Button asChild variant="secondary" className="w-full">
                  <Link href="#">
                    Contacter un conseiller <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
