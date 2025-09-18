import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, ScanLine, BookHeart, ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const features = [
  {
    icon: <Stethoscope className="h-10 w-10 text-primary" />,
    title: "Symptom Checker",
    description: "Get an AI-powered risk assessment based on your symptoms.",
    link: "/symptom-checker",
  },
  {
    icon: <ScanLine className="h-10 w-10 text-primary" />,
    title: "Ultrasound Analysis",
    description: "Upload your ultrasound images for an AI-driven segmentation analysis.",
    link: "/ultrasound-analysis",
  },
  {
    icon: <BookHeart className="h-10 w-10 text-primary" />,
    title: "Awareness Hub",
    description: "Access educational content about breast health and early detection.",
    link: "/awareness",
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-1");

  return (
    <div className="flex flex-col">
      <section className="bg-accent">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24 lg:py-32">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Your Partner in Breast Health
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              HerHealth AI provides advanced tools for early breast cancer detection and awareness. Empower yourself with knowledge and technology.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="/symptom-checker">
                  Check Symptoms <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/awareness">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-2xl md:h-auto md:aspect-square">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </section>
      
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            How HerHealth AI Can Help
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore our suite of tools designed for proactive breast health management.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="group flex transform flex-col text-center transition-transform duration-300 hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-accent p-4 transition-colors duration-300 group-hover:bg-primary/10">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-2xl font-bold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="ghost" asChild className="text-primary">
                  <Link href={feature.link}>
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
