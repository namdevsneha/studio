"use server";

import { symptomCheckerProvidesRiskAssessment, SymptomCheckerProvidesRiskAssessmentOutput } from "@/ai/flows/symptom-checker-risk-assessment";

export async function getRiskAssessment(symptoms: string): Promise<SymptomCheckerProvidesRiskAssessmentOutput> {
  try {
    const result = await symptomCheckerProvidesRiskAssessment({ symptoms });
    return result;
  } catch (error) {
    console.error("Error getting risk assessment:", error);
    throw new Error("Failed to get risk assessment from AI.");
  }
}
