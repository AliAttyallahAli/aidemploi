import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Building, ArrowRight } from "lucide-react";
import Link from "next/link";
import { jobListings } from "./data";
import Image from "next/image";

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
          {jobListings.map((job) => (
            <Card key={job.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start gap-4">
                    <Image src={job.company_logo} alt={`${job.company} logo`} width={48} height={48} className="rounded-lg border p-1" />
                    <div>
                        <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                        <CardDescription className="pt-2 flex items-center gap-2 text-muted-foreground">
                          <Building className="h-4 w-4" /> {job.company}
                        </CardDescription>
                    </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {job.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" /> {job.type}
                </div>
                <p className="pt-2 text-sm line-clamp-2">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/jobs/${job.id}`}>Voir l'offre <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
