
'use server';
/**
 * @fileOverview An AI agent that provides a segmentation mask for a breast ultrasound image
 * by calling a custom-trained model served via a Python Flask API.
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
  async (input) => {
    // URL for your deployed Flask API.
    // Replace this with your actual endpoint URL. You can store this in an environment variable.
    const flaskApiEndpoint = process.env.FLASK_API_ENDPOINT || 'http://localhost:5000/predict';

    try {
      const response = await fetch(flaskApiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: input.photoDataUri }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Flask API request failed with status ${response.status}: ${errorBody}`);
      }

      const result = await response.json();
      
      if (!result.maskDataUri) {
          throw new Error('Invalid response from Flask API: maskDataUri not found.');
      }

      return { maskDataUri: result.maskDataUri };

    } catch (error) {
      console.error("Error calling custom model API:", error);
      throw new Error("Failed to get segmentation mask from custom model.");
    }
  }
);
