
'use server';
/**
 * @fileOverview An AI agent that provides a segmentation mask for a breast ultrasound image.
 *
 * - ultrasoundSegmentation - A function that accepts an ultrasound image and returns a segmentation mask.
 */

import {ai} from '@/ai/genkit';
import {
    UltrasoundSegmentationInputSchema,
    UltrasoundSegmentationOutputSchema,
    type UltrasoundSegmentationInput,
    type UltrasoundSegmentationOutput,
} from './ultrasound-segmentation-types';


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
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: [
            {
                media: {
                    url: input.photoDataUri,
                },
            },
            {
                text: 'Segment the tumor in this ultrasound image. If there is no tumor, return a blank mask.',
            },
        ],
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });
    if (!media?.url) {
      throw new Error('No media returned from the model.');
    }

    return {maskDataUri: media.url};
  }
);
