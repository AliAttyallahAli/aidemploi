
'use client';

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useUser } from "@/context/user-context";
import { Activity, Users, Briefcase, GraduationCap, Loader2, PlusCircle } from "lucide-react";
import Link from "next/link";
import placeholderImages from '@/lib/placeholder-images.json';

const stats = [
    { label: "Utilisateurs Actifs", value: "1,250", icon: Users },
    { label: "Offres d'emploi", value: "340", icon: Briefcase },
    { label: "Formations", value: "58", icon: GraduationCap },
    { label: "Activité Récente", value: "+12%", icon: Activity, change: "+2% vs hier" },
]

const recentUsers = [
    { name: "Moussa Diop", email: "moussa.d@example.com", status: "Actif", avatar: placeholderImages.avatars.recentUser1.src },
    { name: "Awa Gueye", email: "awa.g@example.com", status: "En attente", avatar: placeholderImages.avatars.recentUser2.src },
    { name: "Ibrahim Fall", email: "ibrahim.f@example.com", status: "Actif", avatar: placeholderImages.avatars.recentUser3.src },
    { name: "Khadija Ndiaye", email: "khadija.n@example.com", status: "Banni", avatar: placeholderImages.avatars.recentUser4.src },
    { name: "Abdoulaye Sow", email: "abdoulaye.s@example.com", status: "Actif", avatar: placeholderImages.avatars.recentUser5.src },
]

export default function AdminPage() {
    const { user, loading } = useUser();

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12 md:px-6 flex justify-center items-center h-[50vh]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        )
    }

    if (!user || user.role !== 'admin') {
         return (
            <>
                <PageHeader title="Accès non autorisé" description="Vous devez être un administrateur pour accéder à cette page." />
                <div className="container mx-auto px-4 py-12 md:px-6 text-center">
                    <Card className="max-w-md mx-auto">
                        <CardHeader>
                            <CardTitle>Accès non autorisé</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>Cette page est réservée aux administrateurs.</p>
                        </CardContent>
                    </Card>
                </div>
            </>
        )
    }


    return (
        <>
            <PageHeader 
                title="Tableau de Bord Administrateur"
                description="Gérez les utilisateurs, les offres, les formations et surveillez l'activité de la plateforme."
            />
            <div className="container mx-auto px-4 py-12 md:px-6">
                <div className="flex justify-end mb-8 gap-4">
                     <Button asChild>
                        <Link href="/admin/jobs/new">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Ajouter une offre
                        </Link>
                    </Button>
                    <Button asChild variant="secondary">
                        <Link href="/admin/training/new">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Ajouter une formation
                        </Link>
                    </Button>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map(stat => (
                         <Card key={stat.label}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                {stat.change && <p className="text-xs text-muted-foreground">{stat.change}</p>}
                            </CardContent>
                        </Card>
                    ))}
                </section>

                <section className="mt-12">
                    <Card>
                        <CardHeader>
                            <CardTitle>Utilisateurs Récents</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[40%] sm:w-auto">Nom</TableHead>
                                            <TableHead className="hidden sm:table-cell">Email</TableHead>
                                            <TableHead>Statut</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {recentUsers.map(user => (
                                            <TableRow key={user.email}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar className="h-8 w-8">
                                                            <AvatarImage src={user.avatar} alt={user.name} />
                                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <div className="font-bold">{user.name}</div>
                                                            <div className="text-sm text-muted-foreground sm:hidden">{user.email}</div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="hidden sm:table-cell">{user.email}</TableCell>
                                                <TableCell>
                                                    <Badge variant={user.status === 'Actif' ? 'default' : user.status === 'En attente' ? 'secondary' : 'destructive'}>
                                                        {user.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </div>
        </>
    )
}
