'use client';

import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, BarChart, Check, BookOpen, Star, ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTrainings } from "@/hooks/use-trainings";
import { useEffect, useState } from "react";
import type { Training } from "../data";

export default function TrainingDetailPage({ params }: { params: { id: string } }) {
  const { trainings, loading } = useTrainings();
  const [training, setTraining] = useState<Training | undefined>(undefined);
  const [relatedTrainings, setRelatedTrainings] = useState<Training[]>([]);

  useEffect(() => {
    if (!loading) {
      const foundTraining = trainings.find((t) => t.id === params.id);
      if (foundTraining) {
        setTraining(foundTraining);
        const related = trainings.filter(t => t.id !== foundTraining.id && t.category === foundTraining.category).slice(0, 2);
        setRelatedTrainings(related);
      } else {
        notFound();
      }
    }
  }, [loading, trainings, params.id]);

  if (loading || !training) {
    return (
      <div className="container mx-auto px-4 py-12 md:px-6 flex justify-center items-center h-[80vh]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title={training.title}
        description={`Formation en ${training.category} - Niveau ${training.level}`}
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <div className="relative h-64 w-full">
                            <Image src={training.image} alt={training.title} fill style={{objectFit: 'cover'}} className="rounded-t-md" />
                        </div>
                        <div className="p-6">
                            <Badge variant="secondary" className="w-fit mb-2">{training.category}</Badge>
                            <h2 className="text-3xl font-bold font-headline">{training.title}</h2>
                        </div>
                    </CardHeader>
                    <CardContent className="px-6 space-y-8">
                        <div>
                            <h3 className="font-headline text-xl font-semibold mb-4">Description de la formation</h3>
                            <p className="text-muted-foreground whitespace-pre-line">{training.longDescription}</p>
                        </div>
                        
                        <div>
                            <h3 className="font-headline text-xl font-semibold mb-4">Ce que vous apprendrez</h3>
                            <ul className="space-y-2">
                                {training.learnings.map((learning, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span className="text-muted-foreground">{learning}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-headline text-xl font-semibold mb-4">Prérequis</h3>
                            <ul className="space-y-2">
                                {training.prerequisites.map((prerequisite, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <Star className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span className="text-muted-foreground">{prerequisite}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="border-t pt-8">
                            <h3 className="font-headline text-xl font-semibold mb-4">Votre Formateur</h3>
                             <div className="flex items-center gap-4">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src={training.instructor.avatar} alt={training.instructor.name} />
                                    <AvatarFallback>{training.instructor.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h4 className="font-bold text-lg">{training.instructor.name}</h4>
                                    <p className="text-muted-foreground">{training.instructor.bio}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>

            {/* Sidebar */}
            <div className="space-y-8">
                <Card className="sticky top-24">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Commencer maintenant</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-primary" />
                            <span className="font-semibold">Durée:</span>
                            <span className="text-muted-foreground">{training.duration}</span>
                       </div>
                       <div className="flex items-center gap-2">
                            <BarChart className="h-5 w-5 text-primary" />
                            <span className="font-semibold">Niveau:</span>
                            <span className="text-muted-foreground">{training.level}</span>
                       </div>
                       <div className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-primary" />
                            <span className="font-semibold">Catégorie:</span>
                            <span className="text-muted-foreground">{training.category}</span>
                       </div>
                       <Button size="lg" className="w-full mt-4">
                            S'inscrire à la formation
                        </Button>
                    </CardContent>
                </Card>

                {relatedTrainings.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Formations similaires</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {relatedTrainings.map(related => (
                                <Link href={`/training/${related.id}`} key={related.id} className="block group">
                                  <div className="flex items-start gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                                    <Image src={related.image} alt={related.title} width={80} height={60} className="rounded-md object-cover" />
                                    <div>
                                      <p className="font-semibold text-sm group-hover:text-primary">{related.title}</p>
                                      <p className="text-xs text-muted-foreground">{related.category}</p>
                                    </div>
                                  </div>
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
