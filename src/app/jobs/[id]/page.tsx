import { jobListings } from "../data";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, MapPin, Building, Check, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobListings.find((j) => j.id === params.id);

  if (!job) {
    notFound();
  }

  const relatedJobs = jobListings.filter(j => j.id !== job.id && (j.location === job.location || j.type === job.type)).slice(0, 2);

  return (
    <>
      <PageHeader
        title={job.title}
        description={`Offre d'emploi chez ${job.company} à ${job.location}`}
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row sm:items-start sm:gap-6">
                            <Image src={job.company_logo} alt={`${job.company} logo`} width={80} height={80} className="rounded-lg border p-2 mb-4 sm:mb-0" />
                            <div>
                                <h2 className="text-2xl font-bold font-headline">{job.title}</h2>
                                <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <Building className="h-4 w-4" /> {job.company}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4" /> {job.location}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Briefcase className="h-4 w-4" /> {job.type}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div>
                            <h3 className="font-headline text-xl font-semibold mb-4">Description du poste</h3>
                            <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>
                        </div>
                        
                        <div>
                            <h3 className="font-headline text-xl font-semibold mb-4">Responsabilités</h3>
                            <ul className="space-y-2">
                                {job.responsibilities.map((resp, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span className="text-muted-foreground">{resp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-headline text-xl font-semibold mb-4">Qualifications Requises</h3>
                            <ul className="space-y-2">
                                {job.qualifications.map((qual, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span className="text-muted-foreground">{qual}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <Button size="lg" className="w-full sm:w-auto">Postuler Maintenant</Button>
                    </CardContent>
                </Card>

            </div>

            {/* Sidebar */}
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">À propos de {job.company}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{job.company_description}</p>
                        <Button variant="outline" className="w-full">
                           Voir le site de l'entreprise <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                    </CardContent>
                </Card>

                {relatedJobs.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Offres similaires</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {relatedJobs.map(related => (
                                <Link href={`/jobs/${related.id}`} key={related.id} className="block p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                    <p className="font-semibold">{related.title}</p>
                                    <p className="text-sm text-muted-foreground">{related.company} - {related.location}</p>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
      </div>
    </>
  );
}
