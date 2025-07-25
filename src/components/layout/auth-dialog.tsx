
'use client';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useUser } from '@/context/user-context';
import { Loader2 } from 'lucide-react';

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
        <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 110.5 512 0 398.8 0 256S110.5 0 244 0c73 0 134.3 29.3 179.3 71.8l-68.5 64.2C295.3 103.1 261.3 84 221.8 84c-70.1 0-129.5 53.5-129.5 128.5s59.4 128.5 129.5 128.5c61.8 0 104.5-44.2 114.5-70.5H244V261.8h244z"></path>
    </svg>
);

export function AuthDialog({ open, onOpenChange }: AuthDialogProps) {
  const { login } = useUser();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    login(); // This will eventually call the context's login
    // In a real app, you'd handle success/error and then close the dialog
    // For now, we let the context handle the delay and then we close
    setTimeout(() => {
        setIsLoading(false);
        onOpenChange(false);
    }, 600) // a bit longer than the context delay
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center font-headline text-2xl">Bienvenue</DialogTitle>
          <DialogDescription className="text-center">
            Connectez-vous pour accéder à toutes nos fonctionnalités.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Se connecter</TabsTrigger>
            <TabsTrigger value="register">Créer un compte</TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="space-y-4 pt-4">
              <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Ou continuer avec</span>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={handleLogin} disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : <GoogleIcon />}
                Google
              </Button>
          </TabsContent>
          <TabsContent value="register" className="space-y-4 pt-4">
            <RegisterForm onSubmit={handleLogin} isLoading={isLoading} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}


function LoginForm({ onSubmit, isLoading }: { onSubmit: () => void, isLoading: boolean }) {
    return (
        <form onSubmit={(e) => {e.preventDefault(); onSubmit()}} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="email-login">Email</Label>
                <Input id="email-login" type="email" placeholder="m@example.com" required disabled={isLoading} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password-login">Mot de passe</Label>
                <Input id="password-login" type="password" required disabled={isLoading} />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Se connecter
            </Button>
        </form>
    )
}

function RegisterForm({ onSubmit, isLoading }: { onSubmit: () => void, isLoading: boolean }) {
    return (
        <form onSubmit={(e) => {e.preventDefault(); onSubmit()}} className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="email-register">Email</Label>
                <Input id="email-register" type="email" placeholder="m@example.com" required disabled={isLoading} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password-register">Mot de passe</Label>
                <Input id="password-register" type="password" required disabled={isLoading} />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
                 {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Créer un compte
            </Button>
        </form>
    )
}

