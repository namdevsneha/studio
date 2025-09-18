'use server';
/**
 * @fileOverview An AI flow for segmenting tumors in ultrasound images.
 *
 * - ultrasoundSegmentation - A function that takes an ultrasound image and returns a segmentation mask.
 */

import {ai} from '@/ai/genkit';
import {
  UltrasoundSegmentationInput,
  UltrasoundSegmentationInputSchema,
  UltrasoundSegmentationOutput,
  UltrasoundSegmentationOutputSchema,
} from './ultrasound-segmentation.types';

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
        responseModalities: ['IMAGE', 'TEXT'],
      },
    });

    if (!media || !media.url) {
      throw new Error('Image generation failed or did not return a media URL.');
    }

    return {maskDataUri: media.url};
  }
);
