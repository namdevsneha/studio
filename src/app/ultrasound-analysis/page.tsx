"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, Image as ImageIcon, X, ArrowLeft, AlertTriangle, Sparkles, Wand, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useDropzone } from "react-dropzone";
import { getUltrasoundMask } from "./actions";


type AnalysisState = "idle" | "loading" | "result" | "error";

export default function UltrasoundAnalysisPage() {
  const [state, setState] = useState<AnalysisState>("idle");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [maskImage, setMaskImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
        const dataUri = reader.result as string;
        setUploadedImage(dataUri);
        setState("loading");
        setError(null);
        setMaskImage(null);

        try {
            const result = await getUltrasoundMask(dataUri);
            setMaskImage(result.maskDataUri);
            setState("result");
        } catch (e) {
            console.error(e);
            setError("Analysis failed. Please try another image or check the model configuration.");
            setState("error");
        }
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      handleFileUpload(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg"] },
    maxFiles: 1,
    disabled: state === 'loading',
  });

  const handleReset = () => {
    setUploadedImage(null);
    setMaskImage(null);
    setState("idle");
    setError(null);
  };
  
  const renderContent = () => {
    switch (state) {
      case "idle":
        return (
          <div {...getRootProps()} className={cn("flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer h-80 transition-colors", isDragActive ? "border-primary bg-accent" : "border-border hover:border-primary/50 hover:bg-accent/50")}>
            <input {...getInputProps()} />
            <UploadCloud className="h-16 w-16 text-muted-foreground mb-4"/>
            <p className="text-lg font-semibold">
              {isDragActive ? "Drop the image here..." : "Drag & drop an ultrasound image, or click to select"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">PNG, JPG, or JPEG supported</p>
          </div>
        );
      case "loading":
        return (
             <Card>
                <CardContent className="p-8 text-center">
                    <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4"/>
                    <h3 className="text-xl font-semibold">Analyzing Image...</h3>
                    <p className="text-muted-foreground">The AI is processing the ultrasound. Please wait a moment.</p>
                </CardContent>
             </Card>
        );
      case "result":
        return (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button variant="outline" onClick={handleReset}><ArrowLeft className="mr-2 h-4 w-4"/> Analyze Another Image</Button>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ImageIcon/> Uploaded Image</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border">
                    {uploadedImage && <Image src={uploadedImage} alt="Uploaded Ultrasound" fill className="object-contain" />}
                    </div>
                </CardContent>
                </Card>
                <Card className="bg-accent">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI-Generated Mask</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border">
                        {uploadedImage && <Image src={uploadedImage} alt="Uploaded Ultrasound" fill className="object-contain" />}
                        {maskImage && <Image src={maskImage} alt="AI Generated Mask" fill className="object-contain opacity-50" />}
                    </div>
                </CardContent>
                </Card>
            </div>
             <Alert variant="default" className="bg-background">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>For Demonstration Only</AlertTitle>
                <AlertDescription>
                  This AI-powered feature is for informational purposes. Always consult with a qualified radiologist for an accurate interpretation of ultrasound images.
                </AlertDescription>
              </Alert>
          </div>
        );
      case "error":
         return (
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle/> Analysis Failed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{error}</p>
              <Button onClick={handleReset}>Try Again</Button>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="container mx-auto p-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight">AI Ultrasound Analysis</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Upload a breast ultrasound image to generate an AI-powered segmentation mask.
        </p>
      </div>
      {renderContent()}
    </div>
  );
}
