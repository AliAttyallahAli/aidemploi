'use server';

/**
 * @fileOverview An AI agent that provides personalized job and training program recommendations based on a user's resume and preferences.
 *
 * - personalizedRecommendations - A function that handles the recommendation process.
 * - PersonalizedRecommendationsInput - The input type for the personalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the personalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the user\'s resume.'),
  preferences: z
    .string()
    .describe('The user\'s preferences for job roles and training programs.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedJobRoles: z
    .array(z.string())
    .describe('A list of recommended job roles based on the resume and preferences.'),
  recommendedTrainingPrograms: z
    .array(z.string())
    .describe(
      'A list of recommended training programs based on the resume and preferences.'
    ),
  summary: z
    .string()
    .describe(
      'A summary of the analysis of the resume and preferences, explaining the recommendations.'
    ),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function personalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI assistant that analyzes resumes and user preferences to recommend suitable job roles and training programs.

  Analyze the following resume and user preferences to provide personalized recommendations.

  Resume:
  {{resumeText}}

  Preferences:
  {{preferences}}

  Based on the analysis, recommend relevant job roles and training programs that align with the user's skills and interests. Also, provide a summary explaining the recommendations.

  Format the output as a JSON object with the following keys:
  - recommendedJobRoles: A list of recommended job roles.
  - recommendedTrainingPrograms: A list of recommended training programs.
  - summary: A summary of the analysis and recommendations.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
