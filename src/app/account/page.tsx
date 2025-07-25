import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="flex justify-center items-center py-12 md:py-24">
      <Tabs defaultValue="login" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Se Connecter</TabsTrigger>
          <TabsTrigger value="register">S'inscrire</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Connexion</CardTitle>
              <CardDescription>
                Accédez à votre compte pour suivre vos candidatures.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-login">Email</Label>
                <Input id="email-login" type="email" placeholder="email@exemple.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-login">Mot de passe</Label>
                <Input id="password-login" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full">Se Connecter</Button>
              <Button variant="link" size="sm" className="text-muted-foreground">
                Mot de passe oublié ?
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="register">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Créer un compte</CardTitle>
              <CardDescription>
                Rejoignez notre communauté pour bénéficier de tous nos services.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name-register">Nom complet</Label>
                <Input id="name-register" placeholder="Votre nom" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email-register">Email</Label>
                <Input id="email-register" type="email" placeholder="email@exemple.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-register">Mot de passe</Label>
                <Input id="password-register" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4">
              <Button className="w-full">Créer mon compte</Button>
              <p className="text-xs text-muted-foreground">
                En vous inscrivant, vous acceptez nos{" "}
                <Link href="#" className="underline hover:text-primary">
                  Conditions d'utilisation
                </Link>.
              </p>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
