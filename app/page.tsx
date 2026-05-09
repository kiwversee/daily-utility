import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Banknote, CalendarClock, Shuffle, Timer, NotebookPen, Type } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Simple tools for everyday decisions
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          No login, no complex setup. Just the utilities you need, running directly in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <Link href="/split-bill" className="group">
          <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 border-border/50">
            <CardHeader>
              <Banknote className="w-8 h-8 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle>Split Bill</CardTitle>
              <CardDescription>
                Easily divide expenses among friends and calculate who owes whom.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/deadline" className="group">
          <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 border-border/50">
            <CardHeader>
              <CalendarClock className="w-8 h-8 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle>Deadline Reminder</CardTitle>
              <CardDescription>
                Track important dates and see countdowns in a simple list.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/random" className="group">
          <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 border-border/50">
            <CardHeader>
              <Shuffle className="w-8 h-8 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle>Random Picker</CardTitle>
              <CardDescription>
                Can't decide? Enter your options and let the tool choose for you.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/pomodoro" className="group">
          <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 border-border/50">
            <CardHeader>
              <Timer className="w-8 h-8 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle>Pomodoro Timer</CardTitle>
              <CardDescription>
                Stay focused with customizable work and break intervals.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/scratchpad" className="group">
          <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 border-border/50">
            <CardHeader>
              <NotebookPen className="w-8 h-8 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle>Quick Scratchpad</CardTitle>
              <CardDescription>
                A simple notepad that instantly saves your thoughts locally.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/text-tools" className="group">
          <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 border-border/50">
            <CardHeader>
              <Type className="w-8 h-8 mb-4 text-primary transition-transform group-hover:scale-110" />
              <CardTitle>Text Tools</CardTitle>
              <CardDescription>
                Count words, characters, and quickly transform text formats.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
