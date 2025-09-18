// Summarize the awareness content related to the breast health.

'use server';

/**
 * @fileOverview A flow to summarize awareness content related to breast health and early symptoms.
 *
 * - summarizeAwarenessContent - A function that summarizes the given awareness content.
 * - SummarizeAwarenessContentInput - The input type for the summarizeAwarenessContent function.
 * - SummarizeAwarenessContentOutput - The return type for the summarizeAwarenessContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAwarenessContentInputSchema = z.object({
  awarenessContent: z
    .string()
    .describe('The awareness content to be summarized.'),
});
export type SummarizeAwarenessContentInput = z.infer<
  typeof SummarizeAwarenessContentInputSchema
>;

const SummarizeAwarenessContentOutputSchema = z.object({
  summary: z.string().describe('The summarized awareness content.'),
});
export type SummarizeAwarenessContentOutput = z.infer<
  typeof SummarizeAwarenessContentOutputSchema
>;

export async function summarizeAwarenessContent(
  input: SummarizeAwarenessContentInput
): Promise<SummarizeAwarenessContentOutput> {
  return summarizeAwarenessContentFlow(input);
}

const summarizeAwarenessContentPrompt = ai.definePrompt({
  name: 'summarizeAwarenessContentPrompt',
  input: {schema: SummarizeAwarenessContentInputSchema},
  output: {schema: SummarizeAwarenessContentOutputSchema},
  prompt: `Summarize the following awareness content about breast health and early symptoms:\n\n{{{awarenessContent}}}`,
});

const summarizeAwarenessContentFlow = ai.defineFlow(
  {
    name: 'summarizeAwarenessContentFlow',
    inputSchema: SummarizeAwarenessContentInputSchema,
    outputSchema: SummarizeAwarenessContentOutputSchema,
  },
  async input => {
    const {output} = await summarizeAwarenessContentPrompt(input);
    return output!;
  }
);
