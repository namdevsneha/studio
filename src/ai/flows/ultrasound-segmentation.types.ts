import {z} from 'genkit';

/**
 * @fileOverview Types for the ultrasound segmentation flow.
 *
 * - UltrasoundSegmentationInput - The input type for the ultrasoundSegmentation function.
 * - UltrasoundSegmentationOutput - The return type for the ultrasoundSegmentation function.
 */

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
