"use client";

import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Copy, Trash2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useEffect, useState } from "react";

export default function ScratchpadPage() {
  const [note, setNote] = useLocalStorage<string>("daily-utility-scratchpad", "");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = () => {
    if (!note.trim()) {
      toast.error("Nothing to copy!");
      return;
    }
    navigator.clipboard.writeText(note);
    toast.success("Copied to clipboard!");
  };

  const handleClear = () => {
    if (confirm("Are you sure you want to clear your note?")) {
      setNote("");
      toast.success("Note cleared!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col h-[80vh]">
      <div className="flex items-center justify-between mb-2 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Scratchpad</h1>
            <p className="text-muted-foreground text-sm">Instantly saves as you type</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="w-4 h-4 mr-2" /> Copy
          </Button>
          <Button variant="outline" size="sm" onClick={handleClear} className="text-destructive hover:text-destructive hover:bg-destructive/10">
            <Trash2 className="w-4 h-4 mr-2" /> Clear
          </Button>
        </div>
      </div>

      <Card className="flex-grow flex flex-col overflow-hidden border-border/50">
        <CardContent className="p-0 flex-grow flex flex-col">
          {mounted ? (
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Start typing... Your notes are automatically saved to your browser."
              className="flex-grow resize-none border-0 focus-visible:ring-0 p-6 text-base leading-relaxed bg-transparent rounded-none"
            />
          ) : (
            <div className="flex-grow p-6 text-muted-foreground animate-pulse">Loading workspace...</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
