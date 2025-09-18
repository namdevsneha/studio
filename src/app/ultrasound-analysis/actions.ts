"use server";

import { ultrasoundSegmentation } from "@/ai/flows/ultrasound-segmentation";
import type { UltrasoundSegmentationOutput } from "@/ai/flows/ultrasound-segmentation-types";

export async function getUltrasoundMask(
  imageDataUri: string
): Promise<UltrasoundSegmentationOutput> {
  try {
    const result = await ultrasoundSegmentation({ photoDataUri: imageDataUri });
    return result;
  } catch (error) {
    console.error("Error getting ultrasound mask:", error);
    throw new Error("Failed to get ultrasound mask from AI.");
  }
}
