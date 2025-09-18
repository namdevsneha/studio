"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { UploadCloud, Image as ImageIcon, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type AnalysisState = "idle" | "analyzing" | "result";

export default function UltrasoundAnalysisPage() {
  const [state, setState] = useState<AnalysisState>("idle");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);

  const maskImage = PlaceHolderImages.find((img) => img.id === "ultrasound-mask");
  const mockConfidence = 0.92;

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedImage(URL.createObjectURL(file));
      setState("analyzing");
      
      // Simulate analysis progress
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) {
            clearInterval(interval);
            setTimeout(() => {
              setState("result");
            }, 500);
            return 100;
          }
          return prev + Math.random() * 10;
        });
      }, 200);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg"] },
    maxFiles: 1,
  });

  const handleReset = () => {
    setUploadedImage(null);
    setState("idle");
    setProgress(0);
    setShowOverlay(false);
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
      case "analyzing":
        return (
          <div className="flex flex-col items-center justify-center h-80">
            <h2 className="text-2xl font-semibold mb-4">Analyzing...</h2>
            <Progress value={progress} className="w-full max-w-sm" />
            <p className="text-muted-foreground mt-2">{Math.round(progress)}%</p>
          </div>
        );
      case "result":
        return (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={handleReset}><ArrowLeft className="mr-2 h-4 w-4"/> Analyze Another Image</Button>
               <div className="flex items-center space-x-2">
                <Label htmlFor="overlay-switch">Overlay Mask</Label>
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
                  <CardTitle>AI Analysis Results</CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border">
                     {uploadedImage && <Image src={uploadedImage} alt="Uploaded Ultrasound with mask" fill className="object-contain" />}
                     {maskImage && <Image src={maskImage.imageUrl} alt="Predicted Mask" fill className={cn("object-contain transition-opacity duration-300", showOverlay ? "opacity-50" : "opacity-0")} style={{filter: 'hue-rotate(120deg) contrast(200%)'}}/>}
                  </div>
                   <div className="mt-4">
                    <h3 className="font-semibold">Prediction Confidence</h3>
                    <div className="flex items-center gap-2">
                        <Progress value={mockConfidence * 100} className="w-full h-3"/>
                        <span className="font-bold text-lg text-primary">{(mockConfidence * 100).toFixed(0)}%</span>
                    </div>
                   </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="container mx-auto p-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight">AI Ultrasound Analysis</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Upload a breast ultrasound image to get an AI-driven segmentation analysis. This is a demonstration feature.
        </p>
      </div>
      {renderContent()}
    </div>
  );
}
