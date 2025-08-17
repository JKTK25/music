"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { generatePlaylistAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { ListMusic, LoaderCircle, ServerCrash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: null,
  playlist: [],
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <LoaderCircle className="animate-spin mr-2" /> : <SparklesIcon className="mr-2" />}
      Generate Playlist
    </Button>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m12 3-1.9 4.8-4.8 1.9 4.8 1.9L12 16l1.9-4.8 4.8-1.9-4.8-1.9L12 3z" />
        <path d="M5 22v-5" />
        <path d="M19 22v-5" />
        <path d="M3 17h4" />
        <path d="M17 17h4" />
      </svg>
    )
  }

export function PlaylistGenerator() {
  const [state, formAction] = useActionState(generatePlaylistAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.playlist && state.playlist.length === 0) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div>
      <form action={formAction}>
        <div className="grid w-full gap-2">
          <Textarea 
            name="criteria" 
            placeholder="Describe the playlist you want to create..." 
            rows={4}
            aria-describedby="criteria-error"
            className="bg-card"
          />
          {state.errors?.criteria && (
            <p id="criteria-error" className="text-sm font-medium text-destructive">
              {state.errors.criteria[0]}
            </p>
          )}
          <SubmitButton />
        </div>
      </form>

      {state.playlist && state.playlist.length > 0 && (
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-primary">Your AI-Generated Playlist</h3>
            <ul className="space-y-3">
              {state.playlist.map((song, index) => (
                <li key={index} className="flex items-center gap-3">
                  <ListMusic className="h-5 w-5 text-accent" />
                  <span>{song}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {state.message && !state.playlist && (
         <Alert variant="destructive" className="mt-8">
            <ServerCrash className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
