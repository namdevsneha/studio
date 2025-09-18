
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
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {
          text: 'You are a helpful AI assistant that can segment medical images. Given the following ultrasound image, please return a segmentation mask highlighting any potential tumors.',
        },
        {media: {url: input.photoDataUri}},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media?.url) {
      throw new Error('No media was returned from the model.');
    }

    return {maskDataUri: media.url};
  }
);
