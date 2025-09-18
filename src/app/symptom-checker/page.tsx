import SymptomChecker from "@/components/SymptomChecker";

export default function SymptomCheckerPage() {
  return (
    <div className="container mx-auto max-w-3xl p-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight">AI Symptom Checker</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Enter your symptoms below to receive an AI-generated risk assessment for breast cancer. This tool is for informational purposes only.
        </p>
      </div>
      <SymptomChecker />
    </div>
  );
}
