'use server';
/**
 * @fileOverview An AI agent that provides a risk assessment for breast cancer based on user-provided symptoms.
 *
 * - symptomCheckerProvidesRiskAssessment - A function that accepts a list of symptoms and returns a probability score.
 * - SymptomCheckerProvidesRiskAssessmentInput - The input type for the symptomCheckerProvidesRiskAssessment function.
 * - SymptomCheckerProvidesRiskAssessmentOutput - The return type for the symptomCheckerProvidesRiskAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerProvidesRiskAssessmentInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A comma separated list of symptoms experienced by the user.'),
});
export type SymptomCheckerProvidesRiskAssessmentInput = z.infer<
  typeof SymptomCheckerProvidesRiskAssessmentInputSchema
>;

const SymptomCheckerProvidesRiskAssessmentOutputSchema = z.object({
  probabilityScore: z
    .number()
    .describe(
      'A probability score between 0 and 1 representing the likelihood of breast cancer based on the provided symptoms.'
    ),
  rationale: z
    .string()
    .describe(
      'A brief explanation of why the AI assigned the given probability score.'
    ),
});
export type SymptomCheckerProvidesRiskAssessmentOutput = z.infer<
  typeof SymptomCheckerProvidesRiskAssessmentOutputSchema
>;

export async function symptomCheckerProvidesRiskAssessment(
  input: SymptomCheckerProvidesRiskAssessmentInput
): Promise<SymptomCheckerProvidesRiskAssessmentOutput> {
  return symptomCheckerProvidesRiskAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'symptomCheckerProvidesRiskAssessmentPrompt',
  input: {
    schema: SymptomCheckerProvidesRiskAssessmentInputSchema,
  },
  output: {
    schema: SymptomCheckerProvidesRiskAssessmentOutputSchema,
  },
  prompt: `You are an AI assistant specializing in assessing the likelihood of breast cancer based on symptoms.

You will review the symptoms reported by the user, compare those symptoms to a database of known breast cancer symptoms, and generate a probability score representing the likelihood of cancer based on those factors. The probability score must be between 0 and 1.

Symptoms: {{{symptoms}}}

Based on these symptoms, provide a probability score (between 0 and 1) representing the likelihood of breast cancer, along with a brief explanation of your reasoning.

Ensure that the outputted probability score is a number.`,
});

const symptomCheckerProvidesRiskAssessmentFlow = ai.defineFlow(
  {
    name: 'symptomCheckerProvidesRiskAssessmentFlow',
    inputSchema: SymptomCheckerProvidesRiskAssessmentInputSchema,
    outputSchema: SymptomCheckerProvidesRiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
