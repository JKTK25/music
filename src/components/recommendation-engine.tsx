"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { getRecommendationsAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Bot, Lightbulb, ListMusic, LoaderCircle, ServerCrash } from "lucide-react";

const initialState = {
  message: null,
  recommendations: undefined,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <LoaderCircle className="animate-spin mr-2" /> : <Bot className="mr-2 h-4 w-4" />}
      Get Recommendations
    </Button>
  );
}

export function RecommendationEngine() {
  const [state, formAction] = useActionState(getRecommendationsAction, initialState);

  return (
    <div>
      <Card className="mb-8">
        <CardHeader>
            <CardTitle>Tell us your mood</CardTitle>
            <CardDescription>Let us know how you're feeling for better recommendations (optional).</CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction} className="flex gap-2">
                <Input name="mood" placeholder="e.g., energetic, calm, happy..." className="bg-background"/>
                <SubmitButton />
            </form>
        </CardContent>
      </Card>

      {state.recommendations && (
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <ListMusic className="h-6 w-6 text-accent" />
                    <CardTitle>Recommended Songs</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {state.recommendations.recommendedSongs.split(',').map((song, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-accent mr-2">&#8226;</span>
                    {song.trim()}
                    </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Lightbulb className="h-6 w-6 text-accent" />
                    <CardTitle>Why you'll like it</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{state.recommendations.reasoning}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {state.message && !state.recommendations && (
         <Alert variant="destructive" className="mt-8">
            <ServerCrash className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
