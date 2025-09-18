"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { getRiskAssessment } from "@/app/symptom-checker/actions";
import { Loader2, AlertTriangle, Sparkles } from "lucide-radix";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

const formSchema = z.object({
  symptoms: z.string().min(10, { message: "Please describe your symptoms in at least 10 characters." }),
});

type AssessmentResult = {
  probabilityScore: number;
  rationale: string;
};

export default function SymptomChecker() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { symptoms: "" },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const assessment = await getRiskAssessment(values.symptoms);
      setResult(assessment);
    } catch (err) {
      setError("An error occurred while analyzing symptoms. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  const probabilityPercentage = result ? Math.round(result.probabilityScore * 100) : 0;

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="symptoms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Describe your symptoms</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I found a lump in my right breast, and I've been feeling tired.'"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Analyze Symptoms"}
            </Button>
          </form>
        </Form>
        {error && (
            <Alert variant="destructive" className="mt-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {result && (
          <Card className="mt-8 bg-accent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-headline">
                <Sparkles className="text-primary"/>
                AI Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-primary">Risk Probability</span>
                    <span className="text-sm font-bold text-primary">{probabilityPercentage}%</span>
                </div>
                <Progress value={probabilityPercentage} className="w-full h-3" />
                <p className="text-xs text-muted-foreground mt-1">
                  {probabilityPercentage < 33 ? "Low" : probabilityPercentage < 66 ? "Moderate" : "High"} risk indication.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Rationale</h4>
                <p className="text-muted-foreground text-sm">{result.rationale}</p>
              </div>
               <Alert variant="default" className="bg-background">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Important Disclaimer</AlertTitle>
                <AlertDescription>
                  This is an AI-generated assessment and not a medical diagnosis. Please consult a healthcare professional for an accurate diagnosis.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
