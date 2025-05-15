'use server';

/**
 * @fileOverview An AI agent that generates summaries for blog posts.
 *
 * - generatePostSummary - A function that generates a summary for a given blog post.
 * - GeneratePostSummaryInput - The input type for the generatePostSummary function.
 * - GeneratePostSummaryOutput - The return type for the generatePostSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePostSummaryInputSchema = z.object({
  postContent: z.string().describe('The full content of the blog post.'),
});
export type GeneratePostSummaryInput = z.infer<typeof GeneratePostSummaryInputSchema>;

const GeneratePostSummaryOutputSchema = z.object({
  summary: z.string().describe('A brief summary of the blog post.'),
});
export type GeneratePostSummaryOutput = z.infer<typeof GeneratePostSummaryOutputSchema>;

export async function generatePostSummary(input: GeneratePostSummaryInput): Promise<GeneratePostSummaryOutput> {
  return generatePostSummaryFlow(input);
}

const generatePostSummaryPrompt = ai.definePrompt({
  name: 'generatePostSummaryPrompt',
  input: {schema: GeneratePostSummaryInputSchema},
  output: {schema: GeneratePostSummaryOutputSchema},
  prompt: `You are an AI expert in summarizing blog posts.

  Generate a brief summary of the following blog post content:

  {{postContent}}
  `,
});

const generatePostSummaryFlow = ai.defineFlow(
  {
    name: 'generatePostSummaryFlow',
    inputSchema: GeneratePostSummaryInputSchema,
    outputSchema: GeneratePostSummaryOutputSchema,
  },
  async input => {
    const {output} = await generatePostSummaryPrompt(input);
    return output!;
  }
);
