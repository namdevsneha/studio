'use server';
/**
 * @fileOverview An AI flow for segmenting tumors in ultrasound images.
 *
 * - ultrasoundSegmentation - A function that takes an ultrasound image and returns a segmentation mask.
 * - UltrasoundSegmentationInput - The input type for the ultrasoundSegmentation function.
 * - UltrasoundSegmentationOutput - The return type for the ultrasoundSegmentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const UltrasoundSegmentationInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a breast ultrasound, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type UltrasoundSegmentationInput = z.infer<
  typeof UltrasoundSegmentationInputSchema
>;

export const UltrasoundSegmentationOutputSchema = z.object({
  maskDataUri: z
    .string()
    .describe(
      'The generated segmentation mask as a data URI, with a transparent background except for the highlighted tumor.'
    ),
});
export type UltrasoundSegmentationOutput = z.infer<
  typeof UltrasoundSegmentationOutputSchema
>;

export async function ultrasoundSegmentation(
  input: UltrasoundSegmentationInput
): Promise<UltrasoundSegmentationOutput> {
  return ultrasoundSegmentationFlow(input);
}

const ultrasoundSegmentationFlow = ai.defineFlow(
  {
    name: 'ultrasoundSegmentationFlow',
    inputSchema: UltrasoundSegmentationInputSchema,
    outputSchema: UltrasoundSegmentationOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {
          text: 'You are a medical imaging expert. Create a precise segmentation mask of any potential tumor in this breast ultrasound. The mask should be a specific color (e.g., pink or red) and the background must be transparent. The output should be just the image.',
        },
      ],
      config: {
        responseModalities: ['IMAGE'],
      },
    });

    if (!media || !media.url) {
      throw new Error('Image generation failed or did not return a media URL.');
    }

    return {maskDataUri: media.url};
  }
);
