import { z } from "zod";

export const UltrasoundSegmentationInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type UltrasoundSegmentationInput = z.infer<
  typeof UltrasoundSegmentationInputSchema
>;

export const UltrasoundSegmentationOutputSchema = z.object({
  maskDataUri: z
    .string()
    .describe(
      "The returned image mask as a data URI that must include a MIME type and use Base64 encoding."
    ),
});
export type UltrasoundSegmentationOutput = z.infer<
  typeof UltrasoundSegmentationOutputSchema
>;
