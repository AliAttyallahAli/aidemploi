import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Building, ArrowRight } from "lucide-react";
import Link from "next/link";

const jobListings = [
  {
    title: "Développeur Web Full-Stack",
    company: "Tech Solutions Inc.",
    location: "Dakar, Sénégal",
    type: "Temps plein",
    description: "Rejoignez notre équipe dynamique pour construire des applications web innovantes."
  },
  {
    title: "Comptable Senior",
    company: "Finance Pro",
    location: "Thiès, Sénégal",
    type: "Temps plein",
    description: "Gérez la comptabilité de nos clients grands comptes et participez à la croissance de l'entreprise."
  },
  {
    title: "Assistant Marketing Digital",
    company: "Creative Agency",
    location: "Télétravail",
    type: "Stage",
    description: "Participez à la création et au déploiement de campagnes marketing pour des marques internationales."
  },
  {
    title: "Chef de projet BTP",
    company: "BatiPlus",
    location: "Saint-Louis, Sénégal",
    type: "CDI",
    description: "Supervisez des chantiers de construction d'envergure et gérez les équipes sur le terrain."
  },
  {
    title: "Infirmier / Infirmière",
    company: "Clinique La Sagesse",
    location: "Dakar, Sénégal",
    type: "Temps plein",
    description: " prodiguer des soins infirmiers de qualité aux patients dans un environnement bienveillant."
  },
  {
    title: "Commercial Terrain",
    company: "Distrib Express",
    location: "Mbour, Sénégal",
    type: "CDI",
    description: "Développez notre portefeuille client dans la région de Mbour et atteignez vos objectifs de vente."
  },
];

export default function JobsPage() {
  return (
    <>
      <PageHeader
        title="Trouvez votre prochain emploi"
        description="Parcourez des centaines d'offres d'emploi et trouvez celle qui vous correspond."
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="bg-card p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input placeholder="Mot-clé, titre de poste..." className="md:col-span-2" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Lieu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dakar">Dakar</SelectItem>
                <SelectItem value="thies">Thiès</SelectItem>
                <SelectItem value="saint-louis">Saint-Louis</SelectItem>
                <SelectItem value="mbour">Mbour</SelectItem>
                <SelectItem value="remote">Télétravail</SelectItem>
              </SelectContent>
            </Select>
            <Button>Rechercher</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobListings.map((job, index) => (
            <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                <CardDescription className="pt-2 flex items-center gap-2 text-muted-foreground">
                  <Building className="h-4 w-4" /> {job.company}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {job.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" /> {job.type}
                </div>
                <p className="pt-2 text-sm">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="#">Voir l'offre <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
