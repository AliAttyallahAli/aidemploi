
'use client';

import { useForm, Controller } from 'react-hook-form';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { Job } from '@/app/jobs/data';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type JobFormValues = Omit<Job, 'id'>;

export default function NewJobPage() {
    const router = useRouter();
    const { toast } = useToast();
    const { register, handleSubmit, formState: { isSubmitting }, control } = useForm<JobFormValues>();

    const onSubmit = (data: JobFormValues) => {
        console.log('New job data:', data);
        toast({
            title: 'Offre d\'emploi ajoutée',
            description: `L'offre "${data.title}" a été créée avec succès.`,
        });
        router.push('/admin');
    };

    return (
        <>
            <PageHeader
                title="Ajouter une offre d'emploi"
                description="Remplissez le formulaire pour créer une nouvelle offre d'emploi."
            />
            <div className="container mx-auto px-4 py-12 md:px-6">
                <Card className="max-w-4xl mx-auto">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <CardHeader>
                            <CardTitle>Détails de l'offre</CardTitle>
                            <CardDescription>Fournissez toutes les informations nécessaires pour l'offre d'emploi.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Titre du poste</Label>
                                    <Input id="title" {...register('title', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="company">Entreprise</Label>
                                    <Input id="company" {...register('company', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="location">Lieu</Label>
                                    <Input id="location" {...register('location', { required: true })} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="type">Type de contrat</Label>
                                     <Controller
                                        name="type"
                                        control={control}
                                        render={({ field }) => (
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <SelectTrigger id="type">
                                                    <SelectValue placeholder="Sélectionner un type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Temps plein">Temps plein</SelectItem>
                                                    <SelectItem value="Temps partiel">Temps partiel</SelectItem>
                                                    <SelectItem value="Stage">Stage</SelectItem>
                                                    <SelectItem value="CDI">CDI</SelectItem>
                                                    <SelectItem value="CDD">CDD</SelectItem>
                                                    <SelectItem value="Télétravail">Télétravail</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        )}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description du poste</Label>
                                <Textarea id="description" {...register('description', { required: true })} rows={5} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="responsibilities">Responsabilités (une par ligne)</Label>
                                <Textarea id="responsibilities" {...register('responsibilities')} rows={5} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="qualifications">Qualifications (une par ligne)</Label>
                                <Textarea id="qualifications" {...register('qualifications')} rows={5} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="company_logo">Chemin du logo de l'entreprise</Label>
                                    <Input id="company_logo" {...register('company_logo')} placeholder="/images/company-logos/logo.png" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="company_description">Description de l'entreprise</Label>
                                <Textarea id="company_description" {...register('company_description')} rows={3} />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Ajouter l'offre
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </>
    );
}
