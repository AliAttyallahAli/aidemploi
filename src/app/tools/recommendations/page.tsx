'use client';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { personalizedRecommendations } from '@/ai/flows/personalized-recommendations';
import type { PersonalizedRecommendationsOutput } from '@/ai/flows/personalized-recommendations';
import { Loader2, Sparkles, Terminal, Briefcase, GraduationCap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function RecommendationsPage() {
  const [resumeText, setResumeText] = useState('');
  const [preferences, setPreferences] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendationsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!resumeText.trim()) {
      toast({
        variant: 'destructive',
        title: 'CV manquant',
        description: 'Veuillez coller le texte de votre CV.',
      });
      return;
    }
    if (!preferences.trim()) {
      toast({
        variant: 'destructive',
        title: 'Préférences manquantes',
        description: 'Veuillez indiquer vos préférences.',
      });
      return;
    }

    setIsLoading(true);
    setRecommendations(null);
    setError(null);

    try {
      const result = await personalizedRecommendations({ resumeText, preferences });
      setRecommendations(result);
    } catch (e: any) {
      const errorMessage = e.message || 'Une erreur inattendue est survenue.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Recommandations Personnalisées"
        description="Indiquez votre profil et vos envies, notre IA vous guide vers les meilleures opportunités."
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Votre Profil</CardTitle>
                <CardDescription>Remplissez les champs ci-dessous pour obtenir vos recommandations.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="resume">Texte de votre CV</Label>
                    <Textarea
                      id="resume"
                      placeholder="Copiez et collez le contenu de votre CV ici..."
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      rows={15}
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferences">Vos préférences</Label>
                    <Input
                      id="preferences"
                      placeholder="Ex: poste en marketing digital, télétravail, secteur de la tech"
                      value={preferences}
                      onChange={(e) => setPreferences(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                  <Button type="submit" disabled={isLoading || !resumeText || !preferences} className="w-full">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Génération en cours...
                      </>
                    ) : (
                      "Obtenir mes recommandations"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-8">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground mt-4">Notre IA prépare vos recommandations sur mesure...</p>
              </div>
            )}
            
            {error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Erreur de Génération</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {recommendations && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center gap-2">
                      <Sparkles className="text-primary"/> Résumé de l'analyse
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{recommendations.summary}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center gap-2">
                      <Briefcase /> Rôles recommandés
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-1">
                      {recommendations.recommendedJobRoles.map((role, i) => <li key={i}>{role}</li>)}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center gap-2">
                      <GraduationCap /> Formations suggérées
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                  <ul className="list-disc list-inside space-y-1">
                      {recommendations.recommendedTrainingPrograms.map((program, i) => <li key={i}>{program}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
