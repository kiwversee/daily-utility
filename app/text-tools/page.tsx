"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Copy, Trash2, Type, TypeIcon, Scaling, CaseUpper, CaseLower, Baseline } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function TextToolsPage() {
  const [text, setText] = useState("");

  const charCount = text.length;
  const wordCount = text.trim().split(/\s+/).filter((word) => word.length > 0).length;
  const lineCount = text.split(/\r\n|\r|\n/).length;
  // if text is empty, lineCount is technically 0 for visual purposes
  const displayLineCount = text.length === 0 ? 0 : lineCount;

  const handleCopy = () => {
    if (!text) {
      toast.error("Nothing to copy!");
      return;
    }
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const handleClear = () => {
    setText("");
    toast.success("Text cleared!");
  };

  const toUpperCase = () => setText(text.toUpperCase());
  const toLowerCase = () => setText(text.toLowerCase());
  
  const toTitleCase = () => {
    setText(
      text.replace(
        /\w\S*/g,
        (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
      )
    );
  };

  const removeExtraSpaces = () => {
    setText(text.replace(/\s+/g, ' ').trim());
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-4">
          <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Text Tools</h1>
            <p className="text-muted-foreground text-sm">Count and format your text</p>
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

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="bg-muted/30 border-border/50">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-muted-foreground mb-1">Words</p>
            <p className="text-3xl font-bold">{wordCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30 border-border/50">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-muted-foreground mb-1">Characters</p>
            <p className="text-3xl font-bold">{charCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30 border-border/50">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-muted-foreground mb-1">Lines</p>
            <p className="text-3xl font-bold">{displayLineCount}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Button variant="secondary" size="sm" onClick={toUpperCase}>
          <CaseUpper className="w-4 h-4 mr-2" /> UPPERCASE
        </Button>
        <Button variant="secondary" size="sm" onClick={toLowerCase}>
          <CaseLower className="w-4 h-4 mr-2" /> lowercase
        </Button>
        <Button variant="secondary" size="sm" onClick={toTitleCase}>
          <Baseline className="w-4 h-4 mr-2" /> Title Case
        </Button>
        <Button variant="secondary" size="sm" onClick={removeExtraSpaces}>
          <Scaling className="w-4 h-4 mr-2" /> Remove Spaces
        </Button>
      </div>

      <Card className="border-border/50">
        <CardContent className="p-0">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            className="min-h-[400px] resize-y border-0 focus-visible:ring-0 p-6 text-base leading-relaxed bg-transparent rounded-none"
          />
        </CardContent>
      </Card>
    </div>
  );
}
