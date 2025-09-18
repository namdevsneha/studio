import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2 } from "lucide-react";
import AwarenessSummarizer from "@/components/AwarenessSummarizer";

const selfExamSteps = [
  "Visually inspect your breasts with your arms at your sides, then raised overhead.",
  "Look for any changes in size, shape, color, or any swelling or distortion.",
  "Raise one arm and use the other hand to feel your breast and armpit area.",
  "Use a firm, smooth touch with the first few finger pads of your hand, keeping the fingers flat and together.",
  "Cover the entire breast from top to bottom, side to side — from your collarbone to the top of your abdomen, and from your armpit to your cleavage.",
];

const earlySymptoms = [
    "A new lump or mass in the breast or armpit.",
    "Swelling of all or part of a breast.",
    "Skin irritation or dimpling.",
    "Breast or nipple pain.",
    "Nipple retraction (turning inward).",
    "Redness, scaliness, or thickening of the nipple or breast skin.",
    "Nipple discharge other than breast milk.",
];

const awarenessContent = `Breast cancer is the most common cancer among women worldwide, but early detection significantly increases survival rates. Understanding the signs and performing regular self-examinations are critical first steps in proactive health management. A breast self-exam is a simple, no-cost tool that you can use on a regular basis to check for changes in your breasts. By familiarizing yourself with how your breasts normally look and feel, you can more readily spot any changes. While most breast changes are not cancerous, it is crucial to have anything unusual checked by a healthcare provider. Key symptoms to watch for include new lumps, changes in breast size or shape, skin dimpling, nipple retraction, or unusual discharge. Beyond self-exams, clinical breast exams by a doctor and regular mammograms, as recommended by your healthcare provider based on your age and risk factors, are essential components of a comprehensive breast health strategy. Adopting a healthy lifestyle, including a balanced diet, regular exercise, and limited alcohol consumption, can also help lower your risk.`;

export default function AwarenessPage() {
  const image1 = PlaceHolderImages.find((img) => img.id === "awareness-1");
  const image2 = PlaceHolderImages.find((img) => img.id === "awareness-2");
  const image3 = PlaceHolderImages.find((img) => img.id === "awareness-3");

  return (
    <div className="container mx-auto p-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight">Breast Health Awareness Hub</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Knowledge is power. Learn about early detection and proactive breast care.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">How to Perform a Self-Exam</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {image1 && <Image src={image1.imageUrl} alt={image1.description} data-ai-hint={image1.imageHint} width={600} height={400} className="rounded-lg mb-4 object-cover"/>}
            <ul className="space-y-3">
              {selfExamSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Recognizing Early Symptoms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {image2 && <Image src={image2.imageUrl} alt={image2.description} data-ai-hint={image2.imageHint} width={600} height={400} className="rounded-lg mb-4 object-cover"/>}
            <ul className="space-y-3">
              {earlySymptoms.map((symptom, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-pink-500 mt-1 flex-shrink-0" />
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 lg:mt-12">
        <Card className="bg-accent">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">AI-Powered Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">Click the button below to see how our AI can summarize complex health information into a concise overview.</p>
              <AwarenessSummarizer content={awarenessContent} />
            </CardContent>
        </Card>
      </div>

      <div className="mt-8 lg:mt-12 text-center">
        {image3 && <Image src={image3.imageUrl} alt={image3.description} data-ai-hint={image3.imageHint} width={600} height={400} className="rounded-lg mx-auto object-cover"/>}
        <h3 className="text-2xl font-bold font-headline mt-6">When to See a Doctor</h3>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          If you notice any changes in your breasts, such as a new lump or skin changes, it&apos;s important to consult with a healthcare professional promptly. Early diagnosis is key to effective treatment.
        </p>
      </div>
    </div>
  );
}
