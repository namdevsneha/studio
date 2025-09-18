"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { UploadCloud, Image as ImageIcon, X, ArrowLeft, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getUltrasoundMask } from "./actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useDropzone } from "react-dropzone";


type AnalysisState = "idle" | "analyzing" | "result" | "error";

export default function UltrasoundAnalysisPage() {
  const [state, setState] = useState<AnalysisState>("idle");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [maskImage, setMaskImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [showOverlay, setShowOverlay] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async (file: File) => {
    setState("analyzing");
    setError(null);
    setUploadedImage(URL.createObjectURL(file));

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const photoDataUri = reader.result as string;

      // Simulate initial progress
      let progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 60) return prev;
          return prev + 5;
        });
      }, 200);

      try {
        const result = await getUltrasoundMask(photoDataUri);
        
        clearInterval(progressInterval);
        
        let finalProgressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(finalProgressInterval);
                    setMaskImage(result.maskDataUri);
                    setState("result");
                    return 100;
                }
                return prev + 10;
            });
        }, 50);

      } catch (e) {
        clearInterval(progressInterval);
        console.error(e);
        setError("Sorry, the AI analysis failed. This can happen during periods of high demand. Please try again in a moment.");
        setState("error");
      }
    };
     reader.onerror = () => {
      setError("Failed to read the image file.");
      setState("error");
    };
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      handleAnalysis(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg"] },
    maxFiles: 1,
    disabled: state === 'analyzing',
  });

  const handleReset = () => {
    setUploadedImage(null);
    setMaskImage(null);
    setState("idle");
    setProgress(0);
    setShowOverlay(true);
    setError(null);
  };
  
  const renderAnalyzingState = () => (
    <div className="flex flex-col items-center justify-center h-80 text-center">
        <h2 className="text-2xl font-semibold mb-4">Analyzing...</h2>
        <p className="text-muted-foreground mb-6 max-w-md">Our AI is processing the ultrasound image. This may take up to a minute. Please don't navigate away.</p>
        <Progress value={progress} className="w-full max-w-sm" />
        <p className="text-muted-foreground mt-2">{Math.round(progress)}%</p>
    </div>
  );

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
      case "analyzing":
        return renderAnalyzingState();
      case "result":
        return (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button variant="outline" onClick={handleReset}><ArrowLeft className="mr-2 h-4 w-4"/> Analyze Another Image</Button>
               <div className="flex items-center space-x-2">
                <Label htmlFor="overlay-switch">Show Highlighted Mask</Label>
                <Switch id="overlay-switch" checked={showOverlay} onCheckedChange={setShowOverlay} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><ImageIcon/> Original Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border">
                    {uploadedImage && <Image src={uploadedImage} alt="Uploaded Ultrasound" fill className="object-contain" />}
                  </div>
                </CardContent>
              </Card>

               <Card>
                <CardHeader>
                  <CardTitle>AI Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border">
                     {uploadedImage && <Image src={uploadedImage} alt="Uploaded Ultrasound with mask" fill className="object-contain" />}
                     {maskImage && <Image src={maskImage} alt="Predicted Mask" fill className={cn("object-contain transition-opacity duration-300", showOverlay ? "opacity-70" : "opacity-0")} style={{filter: 'hue-rotate(280deg) contrast(200%) brightness(1.2)'}}/>}
                  </div>
                </CardContent>
              </Card>
            </div>
             <Alert variant="default" className="bg-background">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>For Demonstration Only</AlertTitle>
                <AlertDescription>
                  This AI-powered feature provides a segmentation mask for informational purposes. It is not a medical diagnosis. Always consult with a qualified radiologist for an accurate interpretation of ultrasound images.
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
              <p className="text-destructive-foreground">{error}</p>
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
          Upload a breast ultrasound image to get an AI-driven segmentation analysis highlighting potential areas of concern.
        </p>
      </div>
      {renderContent()}
    </div>
  );
}
