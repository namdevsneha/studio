"use server";

import { ultrasoundSegmentation, UltrasoundSegmentationOutput } from "@/ai/flows/ultrasound-segmentation";

export async function getUltrasoundMask(photoDataUri: string): Promise<UltrasoundSegmentationOutput> {
  try {
    const result = await ultrasoundSegmentation({ photoDataUri });
    return result;
  } catch (error) {
    console.error("Error getting ultrasound mask:", error);
    throw new Error("Failed to get ultrasound mask from AI.");
  }
}
