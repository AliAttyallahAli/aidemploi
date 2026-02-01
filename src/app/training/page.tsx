'use client';

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, BarChart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { useTrainings } from "@/hooks/use-trainings";
import { Skeleton } from "@/components/ui/skeleton";

export default function TrainingPage() {
  const { trainings, loading } = useTrainings();

  if (loading) {
    return (
        <>
            <PageHeader
                title="Développez vos compétences"
                description="Explorez nos programmes de formation pour acquérir les compétences les plus recherchées sur le marché du travail."
            />
            <div className="container mx-auto px-4 py-12 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Card key={i} className="flex flex-col">
                            <CardHeader>
                                <Skeleton className="relative h-48 w-full mb-4" />
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-7 w-3/4 pt-2" />
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full mt-2" />
                                <Skeleton className="h-4 w-2/3 mt-2" />
                                <div className="mt-4 flex flex-col space-y-2 text-sm">
                                    <Skeleton className="h-5 w-1/2" />
                                    <Skeleton className="h-5 w-1/2" />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Skeleton className="h-10 w-full" />
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
  }

  return (
    <>
      <PageHeader
        title="Développez vos compétences"
        description="Explorez nos programmes de formation pour acquérir les compétences les plus recherchées sur le marché du travail."
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainings.map((program) => (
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
      </div>
    </>
  );
}
