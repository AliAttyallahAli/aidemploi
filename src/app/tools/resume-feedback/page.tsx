'use client';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { resumeFeedback } from '@/ai/flows/resume-feedback';
import type { ResumeFeedbackOutput } from '@/ai/flows/resume-feedback';
import { Loader2, FileUp, Sparkles, Terminal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ResumeFeedbackPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<ResumeFeedbackOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "Fichier trop volumineux",
          description: "Veuillez sélectionner un fichier de moins de 4 Mo.",
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      toast({
        variant: "destructive",
        title: "Aucun fichier sélectionné",
        description: "Veuillez sélectionner un fichier de CV.",
      });
      return;
    }

    setIsLoading(true);
    setFeedback(null);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const resumeDataUri = reader.result as string;
        const result = await resumeFeedback({ resumeDataUri });
        setFeedback(result);
      };
      reader.onerror = () => {
        throw new Error("Erreur lors de la lecture du fichier.");
      };
    } catch (e: any) {
      setError(e.message || "Une erreur inattendue est survenue.");
      toast({
        variant: "destructive",
        title: "Erreur",
        description: e.message || "Une erreur inattendue est survenue.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Analyse de CV par IA"
        description="Téléchargez votre CV pour recevoir une analyse instantanée et des conseils d'amélioration."
      />
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <FileUp /> Télécharger votre CV
              </CardTitle>
              <CardDescription>Formats acceptés : PDF, DOCX. Taille maximale : 4Mo.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx"
                  disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading || !file} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyse en cours...
                    </>
                  ) : (
                    "Obtenir l'analyse"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {isLoading && (
            <div className="text-center mt-8">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground mt-2">Notre IA analyse votre CV...</p>
            </div>
          )}

          {error && (
            <Alert variant="destructive" className="mt-8">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Erreur d'analyse</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {feedback && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  <Sparkles className="text-primary"/> Votre Analyse Personnalisée
                </CardTitle>
                <CardDescription>Voici les points clés identifiés par notre intelligence artificielle.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                  {feedback.feedback}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
