
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, User, Loader2, ListOrdered, Link, Copy, Users } from "lucide-react";
import React, { useEffect } from "react";
import { useUser } from "@/context/user-context";
import { useForm, Controller } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import type { UserProfile } from "@/context/user-context";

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
    
    const referralLink = user ? `https://aideemploi.com/r/${user.firstname.toLowerCase()}-${user.lastname.toLowerCase()}` : '';
    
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
            <div className="container mx-auto px-4 py-12 md:px-6 text-center">
                <Card className="max-w-md mx-auto">
                    <CardHeader>
                        <CardTitle>Accès non autorisé</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Veuillez vous connecter pour accéder à votre profil.</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-12">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Card className="max-w-4xl mx-auto">
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">Mon Profil</CardTitle>
                        <CardDescription>Mettez à jour vos informations pour personnaliser votre expérience.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        {/* Profile Picture Section */}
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

                        {/* Personal Information */}
                        <div className="space-y-4">
                            <h3 className="font-headline text-xl font-semibold border-b pb-2">Informations Personnelles</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstname">Prénom</Label>
                                    <Input id="firstname" placeholder="Ex: Moussa" {...register("firstname")} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastname">Nom</Label>
                                    <Input id="lastname" placeholder="Ex: Diop" {...register("lastname")} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="birthdate">Date de naissance</Label>
                                    <Controller
                                        name="birthdate"
                                        control={control}
                                        render={({ field }) => (
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "w-full justify-start text-left font-normal",
                                                            !field.value && "text-muted-foreground"
                                                        )}
                                                    >
                                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                                        {field.value ? format(new Date(field.value), "PPP") : <span>Choisissez une date</span>}
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0">
                                                    <Calendar
                                                        mode="single"
                                                        selected={field.value ? new Date(field.value) : undefined}
                                                        onSelect={field.onChange}
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        )}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="birthplace">Lieu de naissance</Label>
                                    <Input id="birthplace" placeholder="Ex: Dakar" {...register("birthplace")} />
                                </div>
                            </div>
                        </div>

                        {/* Biography */}
                        <div className="space-y-2">
                            <h3 className="font-headline text-xl font-semibold border-b pb-2">Biographie</h3>
                            <Label htmlFor="bio">Votre biographie</Label>
                            <Textarea id="bio" placeholder="Parlez-nous un peu de vous..." rows={4} {...register("bio")} />
                        </div>
                        
                        {/* Location */}
                        <div className="space-y-4">
                            <h3 className="font-headline text-xl font-semibold border-b pb-2">Lieu de résidence</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="city">Ville</Label>
                                    <Input id="city" placeholder="Ex: Thiès" {...register("city")} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="country">Pays</Label>
                                    <Input id="country" placeholder="Ex: Sénégal" {...register("country")} />
                                </div>
                            </div>
                        </div>

                        {/* Professional and Educational Info */}
                        <div className="space-y-4">
                            <h3 className="font-headline text-xl font-semibold border-b pb-2">Parcours</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="job">Fonction actuelle</Label>
                                    <Input id="job" placeholder="Ex: Développeur Web" {...register("job")} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="school">École</Label>
                                    <Input id="school" placeholder="Ex: Lycée Blaise Diagne" {...register("school")} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="university">Université</Label>
                                    <Input id="university" placeholder="Ex: Université Cheikh Anta Diop" {...register("university")} />
                                </div>
                            </div>
                        </div>

                        {/* Personal Details */}
                        <div className="space-y-4">
                            <h3 className="font-headline text-xl font-semibold border-b pb-2">Détails Personnels</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="marital-status">Situation matrimoniale</Label>
                                    <Controller
                                        name="maritalStatus"
                                        control={control}
                                        render={({ field }) => (
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <SelectTrigger id="marital-status">
                                                    <SelectValue placeholder="Sélectionnez..." />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="single">Célibataire</SelectItem>
                                                    <SelectItem value="married">Marié(e)</SelectItem>
                                                    <SelectItem value="divorced">Divorcé(e)</SelectItem>
                                                    <SelectItem value="widowed">Veuf(ve)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        )}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="interests">Centres d'intérêt</Label>
                                    <Input id="interests" placeholder="Ex: Football, lecture, codage" {...register("interests")} />
                                    <p className="text-sm text-muted-foreground">Séparez les centres d'intérêt par des virgules.</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex justify-end pt-4">
                            <Button size="lg" type="submit" disabled={isSubmitting || !isDirty} className="w-full sm:w-auto">
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Sauvegarder les modifications
                            </Button>
                        </div>

                    </CardContent>
                </Card>
            </form>
            
             <Card className="max-w-4xl mx-auto w-full">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2">
                       <Link /> Parrainage
                    </CardTitle>
                    <CardDescription>Partagez ce lien pour parrainer de nouveaux utilisateurs et bénéficiez d'avantages.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="flex flex-col sm:flex-row gap-2">
                       <Input value={referralLink} readOnly />
                       <Button onClick={copyToClipboard} className="w-full sm:w-auto">
                           <Copy className="mr-2 h-4 w-4" />
                           Copier
                        </Button>
                   </div>
                </CardContent>
            </Card>

            <Card className="max-w-4xl mx-auto w-full">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2">
                       <Users /> Mes Filleuls
                    </CardTitle>
                    <CardDescription>Voici la liste des utilisateurs que vous avez parrainés.</CardDescription>
                </CardHeader>
                <CardContent>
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
                </CardContent>
            </Card>

            <Card className="max-w-4xl mx-auto w-full">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-2">
                       <ListOrdered /> Mes Activités Récentes
                    </CardTitle>
                    <CardDescription>Voici la liste des services que vous avez récemment utilisés sur la plateforme.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Service</TableHead>
                                <TableHead>Catégorie</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Statut</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activities.map((activity) => (
                                <TableRow key={activity.id}>
                                    <TableCell className="font-medium">{activity.service}</TableCell>
                                    <TableCell>{activity.category}</TableCell>
                                    <TableCell>{format(activity.date, 'dd/MM/yyyy')}</TableCell>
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
                </CardContent>
            </Card>

        </div>
    </div>
  );
}

    
