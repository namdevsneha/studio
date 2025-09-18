import { HeartPulse } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="flex items-center space-x-2">
            <HeartPulse className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">HerHealth AI</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground md:mt-0">
            © {new Date().getFullYear()} HerHealth AI. All rights reserved.
          </p>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Disclaimer: HerHealth AI is an informational tool and not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </div>
    </footer>
  );
}
