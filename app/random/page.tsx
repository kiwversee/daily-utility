"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowLeft, Trash2, Shuffle, Plus } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type RandomOption = {
  id: string;
  text: string;
};

export default function RandomPage() {
  const [options, setOptions] = useLocalStorage<RandomOption[]>("random-options", []);
  const [newOption, setNewOption] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  const addOption = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOption.trim()) {
      toast.error("Please enter an option.");
      return;
    }

    setOptions([...options, { id: crypto.randomUUID(), text: newOption.trim() }]);
    setNewOption("");
    setResult(null); // Clear previous result
  };

  const removeOption = (id: string) => {
    setOptions(options.filter((o) => o.id !== id));
    setResult(null);
  };

  const clearOptions = () => {
    setOptions([]);
    setResult(null);
  };

  const pickRandom = () => {
    if (options.length < 2) {
      toast.error("Add at least 2 options to pick from.");
      return;
    }

    setIsPicking(true);
    setResult(null);

    // Fake shuffling effect
    let count = 0;
    const interval = setInterval(() => {
      count++;
      const randomIndex = Math.floor(Math.random() * options.length);
      setResult(options[randomIndex].text);

      if (count > 10) {
        clearInterval(interval);
        setIsPicking(false);
        const finalIndex = Math.floor(Math.random() * options.length);
        setResult(options[finalIndex].text);
      }
    }, 100);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Random Picker</h1>
          <p className="text-muted-foreground">Can't decide? Let the tool choose for you.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Options</CardTitle>
              <CardDescription>Add the choices you are debating between.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={addOption} className="flex gap-2">
                <Input
                  placeholder="E.g., Pizza, Burgers..."
                  value={newOption}
                  onChange={(e) => setNewOption(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" size="icon" variant="secondary">
                  <Plus className="w-4 h-4" />
                </Button>
              </form>

              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {options.length === 0 ? (
                  <p className="text-center text-sm text-muted-foreground py-4">No options added yet.</p>
                ) : (
                  options.map((option) => (
                    <div key={option.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50 border group">
                      <span className="truncate pr-4">{option.text}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeOption(option.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {options.length > 0 && (
                <div className="flex justify-between pt-2">
                  <Button variant="ghost" size="sm" onClick={clearOptions} className="text-muted-foreground">
                    Clear All
                  </Button>
                  <span className="text-sm text-muted-foreground flex items-center">
                    {options.length} item{options.length !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center justify-center min-h-[250px] space-y-8">
              <div className="flex-1 flex items-center justify-center w-full">
                {result ? (
                  <div className={cn(
                    "text-3xl sm:text-4xl font-bold text-center px-4 transition-all duration-300 break-words w-full",
                    isPicking ? "text-muted-foreground scale-95 blur-[1px]" : "text-primary scale-100 animate-in zoom-in-95"
                  )}>
                    {result}
                  </div>
                ) : (
                  <div className="text-muted-foreground text-center">
                    <Shuffle className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Add options and click Pick to start</p>
                  </div>
                )}
              </div>

              <Button 
                size="lg" 
                className="w-full h-14 text-lg rounded-xl shadow-sm hover:shadow transition-all" 
                onClick={pickRandom}
                disabled={options.length < 2 || isPicking}
              >
                <Shuffle className={cn("w-5 h-5 mr-2", isPicking && "animate-spin")} />
                {isPicking ? "Choosing..." : "Pick for me"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
