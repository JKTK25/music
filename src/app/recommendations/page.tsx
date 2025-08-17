import { RecommendationEngine } from "@/components/recommendation-engine";
import { Bot } from "lucide-react";

export default function RecommendationsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <Bot className="mx-auto h-12 w-12 text-accent mb-4" />
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">Smart Recommendations</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Discover your next favorite song. Our AI analyzes your taste to find music you'll love.
          Optionally, add your current mood for more tailored suggestions.
        </p>
      </div>
      <RecommendationEngine />
    </div>
  );
}
