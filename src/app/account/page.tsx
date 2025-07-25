
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, User } from "lucide-react";
import React from "react";


export default function AccountPage() {
    const [date, setDate] = React.useState<Date>();

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Mon Profil</CardTitle>
                <CardDescription>Mettez à jour vos informations pour personnaliser votre expérience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                {/* Profile Picture Section */}
                <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" />
                        <AvatarFallback>
                            <User className="h-12 w-12" />
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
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
                            <Input id="firstname" placeholder="Ex: Moussa" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastname">Nom</Label>
                            <Input id="lastname" placeholder="Ex: Diop" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="birthdate">Date de naissance</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Choisissez une date</span>}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="birthplace">Lieu de naissance</Label>
                            <Input id="birthplace" placeholder="Ex: Dakar" />
                        </div>
                     </div>
                </div>

                {/* Biography */}
                <div className="space-y-2">
                     <h3 className="font-headline text-xl font-semibold border-b pb-2">Biographie</h3>
                    <Label htmlFor="bio">Votre biographie</Label>
                    <Textarea id="bio" placeholder="Parlez-nous un peu de vous..." rows={4} />
                </div>
                
                {/* Location */}
                 <div className="space-y-4">
                     <h3 className="font-headline text-xl font-semibold border-b pb-2">Lieu de résidence</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="city">Ville</Label>
                            <Input id="city" placeholder="Ex: Thiès" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="country">Pays</Label>
                            <Input id="country" placeholder="Ex: Sénégal" />
                        </div>
                     </div>
                </div>

                {/* Professional and Educational Info */}
                <div className="space-y-4">
                     <h3 className="font-headline text-xl font-semibold border-b pb-2">Parcours</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="job">Fonction actuelle</Label>
                            <Input id="job" placeholder="Ex: Développeur Web" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="school">École</Label>
                            <Input id="school" placeholder="Ex: Lycée Blaise Diagne" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="university">Université</Label>
                            <Input id="university" placeholder="Ex: Université Cheikh Anta Diop" />
                        </div>
                     </div>
                </div>

                {/* Personal Details */}
                <div className="space-y-4">
                    <h3 className="font-headline text-xl font-semibold border-b pb-2">Détails Personnels</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="marital-status">Situation matrimoniale</Label>
                             <Select>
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
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="interests">Centres d'intérêt</Label>
                            <Input id="interests" placeholder="Ex: Football, lecture, codage" />
                             <p className="text-sm text-muted-foreground">Séparez les centres d'intérêt par des virgules.</p>
                        </div>
                    </div>
                </div>
                
                <div className="flex justify-end pt-4">
                    <Button size="lg">Sauvegarder les modifications</Button>
                </div>

            </CardContent>
        </Card>
    </div>
  );
}
