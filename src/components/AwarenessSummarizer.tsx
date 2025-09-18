"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { getSummary } from "@/app/awareness/actions";
import { Loader2, Sparkles, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

type AwarenessSummarizerProps = {
  content: string;
};

export default function AwarenessSummarizer({ content }: AwarenessSummarizerProps) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSummarize = async () => {
    setLoading(true);
    setError("");
    setSummary("");
    try {
      const result = await getSummary(content);
      setSummary(result.summary);
    } catch (e) {
      setError("Failed to generate summary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleSummarize} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate AI Summary
          </>
        )}
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {summary && (
        <div className="p-4 bg-background rounded-lg border">
          <p className="text-sm text-foreground">{summary}</p>
        </div>
      )}
    </div>
  );
}
