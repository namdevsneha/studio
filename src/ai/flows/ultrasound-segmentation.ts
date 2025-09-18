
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
    // This is where you would call your deployed TensorFlow model.
    // The photoDataUri is a base64 encoded string. You may need to
    // process it depending on your model's expected input format.

    // IMPORTANT: Replace this with your actual Vertex AI endpoint URL.
    const modelEndpoint = process.env.VERTEX_AI_ENDPOINT;

    if (!modelEndpoint) {
      throw new Error('VERTEX_AI_ENDPOINT environment variable not set.');
    }
    
    // The base64 data needs to be extracted from the data URI.
    const base64ImageData = input.photoDataUri.split(',')[1];

    // The request payload will depend on how you've configured your Vertex AI endpoint.
    // This is a common format for TensorFlow models.
    const requestPayload = {
      instances: [
        {
          // Your model might expect the b64 string directly
          b64_input: base64ImageData
          // Or it might need a different key, e.g., "image_bytes"
        }
      ]
    };

    const response = await fetch(modelEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // You'll need to handle authentication with your Vertex AI endpoint.
        // This is often done with an OAuth 2.0 token.
        // 'Authorization': `Bearer YOUR_ACCESS_TOKEN`
      },
      body: JSON.stringify(requestPayload)
    });

    if (!response.ok) {
        const errorBody = await response.text();
        console.error("Error from model endpoint:", errorBody);
        throw new Error(`Model prediction failed with status: ${response.status}`);
    }

    const predictionResult = await response.json();
    
    // The structure of the response will depend on your model's output.
    // You'll need to extract the base64-encoded mask from the predictions.
    // This is an example structure.
    const maskBase64 = predictionResult?.predictions?.[0]?.b64_output;
    
    if (!maskBase64) {
      throw new Error('Could not parse mask from model response.');
    }

    // Re-assemble the data URI for the client to render.
    const maskDataUri = `data:image/png;base64,${maskBase64}`;

    return {maskDataUri: maskDataUri};
  }
);
