"use server";

import { summarizeAwarenessContent, SummarizeAwarenessContentOutput } from "@/ai/flows/summarize-awareness-content";

export async function getSummary(content: string): Promise<SummarizeAwarenessContentOutput> {
  try {
    const result = await summarizeAwarenessContent({ awarenessContent: content });
    return result;
  } catch (error) {
    console.error("Error getting summary:", error);
    throw new Error("Failed to get summary from AI.");
  }
}
