
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, User, Loader2, ListOrdered, Link as LinkIcon, Copy, Users } from "lucide-react";
import React, { useEffect } from "react";
import { useUser } from "@/context/user-context";
import { useForm, Controller } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import type { UserProfile } from "@/context/user-context";
import { PageHeader } from "@/components/page-header";

export default function AccountPage() {
    const { user, updateUser, loading, activities, referrals } = useUser();
    const { toast } = useToast();
    const { register, handleSubmit, control, reset, formState: { isSubmitting, isDirty } } = useForm<UserProfile>();

    useEffect(() => {
        if (user) {
            reset(user);
        }
    }, [user, reset]);

    const onSubmit = (data: UserProfile) => {
        updateUser(data);
        toast({
            title: "Profil mis à jour",
            description: "Vos informations ont été sauvegardées avec succès.",
        });
        reset(data); // To reset the dirty state
    };
    
    const referralLink = typeof window !== 'undefined' 
        ? `${window.location.origin}/r/${user?.firstname?.toLowerCase()}-${user?.lastname?.toLowerCase()}` 
        : '';
    
    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralLink);
        toast({
            title: "Copié !",
            description: "Le lien de parrainage a été copié dans le presse-papiers.",
        })
    }

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12 md:px-6 flex justify-center items-center h-[50vh]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        )
    }

    if (!user) {
        return (
            <>
                <PageHeader title="Accès non autorisé" description="Veuillez vous connecter pour accéder à votre espace personnel." />
                <div className="container mx-auto px-4 py-12 md:px-6 text-center">
                    <Card className="max-w-md mx-auto">
                        <CardHeader>
                            <CardTitle>Connexion requise</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Vous devez être connecté pour voir cette page.</p>
                        </CardContent>
                    </Card>
                </div>
            </>
        )
    }

  return (
    <>
        <PageHeader title={`Bienvenue, ${user.firstname}`} description="Gérez vos informations personnelles, suivez vos activités et parrainez de nouveaux membres." />
        <div className="container mx-auto px-4 py-12 md:px-6 space-y-12">
            <Card>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Modifier mon profil</CardTitle>
                        <CardDescription>Mettez à jour vos informations pour personnaliser votre expérience.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={user.avatar} alt="User avatar" />
                                <AvatarFallback>
                                    <User className="h-12 w-12" />
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col gap-2 w-full sm:w-auto">
                                <Label htmlFor="picture">Photo de profil</Label>
                                <Input id="picture" type="file" className="max-w-xs" />
                                <p className="text-sm text-muted-foreground">PNG, JPG, GIF jusqu'à 5Mo.</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="firstname">Prénom</Label>
                                <Input id="firstname" placeholder="Ex: Moussa" {...register("firstname")} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastname">Nom</Label>
                                <Input id="lastname" placeholder="Ex: Diop" {...register("lastname")} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="job">Fonction actuelle</Label>
                                <Input id="job" placeholder="Ex: Développeur Web" {...register("job")} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="city">Ville</Label>
                                <Input id="city" placeholder="Ex: Thiès" {...register("city")} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="bio">Biographie</Label>
                            <Textarea id="bio" placeholder="Parlez-nous un peu de vous..." rows={4} {...register("bio")} />
                        </div>
                        
                    </CardContent>
                     <CardFooter className="flex justify-end">
                        <Button size="lg" type="submit" disabled={isSubmitting || !isDirty}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Sauvegarder
                        </Button>
                    </CardFooter>
                </form>
            </Card>
            
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                       <LinkIcon /> Mon Lien de Parrainage
                    </CardTitle>
                    <CardDescription>Partagez ce lien pour parrainer de nouveaux utilisateurs et bénéficiez d'avantages.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="flex flex-col sm:flex-row gap-2">
                       <Input value={referralLink} readOnly />
                       <Button onClick={copyToClipboard} className="w-full sm:w-auto flex-shrink-0">
                           <Copy className="mr-2 h-4 w-4" />
                           Copier
                        </Button>
                   </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                       <Users /> Mes Filleuls ({referrals.length})
                    </CardTitle>
                    <CardDescription>Voici la liste des utilisateurs que vous avez parrainés.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nom</TableHead>
                                    <TableHead>Date d'inscription</TableHead>
                                    <TableHead className="text-right">Statut</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {referrals.map((referral) => (
                                    <TableRow key={referral.id}>
                                        <TableCell className="font-medium">{referral.name}</TableCell>
                                        <TableCell>{format(referral.date, 'dd/MM/yyyy')}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant={
                                                referral.status === 'Actif' ? 'default' : 'secondary'
                                            }>
                                                {referral.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                   </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl flex items-center gap-2">
                       <ListOrdered /> Mes Activités Récentes
                    </CardTitle>
                    <CardDescription>Voici la liste des services que vous avez récemment utilisés sur la plateforme.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Service</TableHead>
                                    <TableHead className="hidden sm:table-cell">Catégorie</TableHead>
                                    <TableHead className="hidden md:table-cell">Date</TableHead>
                                    <TableHead className="text-right">Statut</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {activities.map((activity) => (
                                    <TableRow key={activity.id}>
                                        <TableCell className="font-medium">
                                            <div>{activity.service}</div>
                                            <div className="text-sm text-muted-foreground sm:hidden">{activity.category} - {format(activity.date, 'dd/MM/yyyy')}</div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell">{activity.category}</TableCell>
                                        <TableCell className="hidden md:table-cell">{format(activity.date, 'dd/MM/yyyy')}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant={
                                                activity.status === 'Terminé' || activity.status === 'Approuvé' ? 'default' 
                                                : activity.status === 'En cours' ? 'secondary' 
                                                : 'destructive'
                                            }>
                                                {activity.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                   </div>
                </CardContent>
            </Card>

        </div>
    </>
  );
}
