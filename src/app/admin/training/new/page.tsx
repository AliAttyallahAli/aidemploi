'use client';

import { useForm } from 'react-hook-form';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { Training } from '@/app/training/data';
import { useRouter } from 'next/navigation';
import { useTrainings } from '@/hooks/use-trainings';

// The form will handle learnings and prerequisites as single strings.
type TrainingFormValues = Omit<Training, 'id' | 'learnings' | 'prerequisites'> & {
    learnings: string;
    prerequisites: string;
};


export default function NewTrainingPage() {
    const router = useRouter();
    const { toast } = useToast();
    const { register, handleSubmit, formState: { isSubmitting } } = useForm<TrainingFormValues>();
    const { addTraining } = useTrainings();

    const onSubmit = (data: TrainingFormValues) => {
        const newTraining: Omit<Training, 'id'> = {
            ...data,
            learnings: data.learnings.split('\n').filter(l => l.trim() !== ''),
            prerequisites: data.prerequisites.split('\n').filter(p => p.trim() !== ''),
        };
        addTraining(newTraining);
        toast({
            title: 'Formation ajoutée',
            description: `La formation "${data.title}" a été créée avec succès.`,
        });
        router.push('/training');
    };

    return (
        <>
            <PageHeader
                title="Ajouter une formation"
                description="Remplissez le formulaire pour créer une nouvelle formation."
            />
            <div className="container mx-auto px-4 py-12 md:px-6">
                <Card className="max-w-4xl mx-auto">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <CardHeader>
                            <CardTitle>Détails de la formation</CardTitle>
                            <CardDescription>Fournissez toutes les informations nécessaires pour la formation.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Titre de la formation</Label>
                                    <Input id="title" {...register('title', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="category">Catégorie</Label>
                                    <Input id="category" {...register('category', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="duration">Durée</Label>
                                    <Input id="duration" {...register('duration', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="level">Niveau</Label>
                                    <Input id="level" {...register('level', { required: true })} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description courte</Label>
                                <Textarea id="description" {...register('description', { required: true })} rows={3} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="longDescription">Description longue</Label>
                                <Textarea id="longDescription" {...register('longDescription', { required: true })} rows={6} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="image">Chemin de l'image</Label>
                                <Input id="image" {...register('image')} placeholder="/images/training/image.jpg" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="learnings">Objectifs (un par ligne)</Label>
                                <Textarea id="learnings" {...register('learnings')} rows={5} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="prerequisites">Prérequis (un par ligne)</Label>
                                <Textarea id="prerequisites" {...register('prerequisites')} rows={3} />
                            </div>
                            <fieldset className="border p-4 rounded-md">
                                <legend className="px-2 font-medium text-sm">Informations sur le formateur</legend>
                                <div className="space-y-4 pt-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="instructor.name">Nom du formateur</Label>
                                        <Input id="instructor.name" {...register('instructor.name', { required: true })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="instructor.bio">Bio du formateur</Label>
                                        <Input id="instructor.bio" {...register('instructor.bio')} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="instructor.avatar">Chemin de l'avatar du formateur</Label>
                                        <Input id="instructor.avatar" {...register('instructor.avatar')} placeholder="/images/avatars/instructor.png" />
                                    </div>
                                </div>
                            </fieldset>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Ajouter la formation
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </>
    );
}
