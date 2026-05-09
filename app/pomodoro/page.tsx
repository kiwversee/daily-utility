"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RotateCcw, ArrowLeft, Timer } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Mode = "focus" | "shortBreak" | "longBreak";

const MODES = {
  focus: { label: "Focus", minutes: 25 },
  shortBreak: { label: "Short Break", minutes: 5 },
  longBreak: { label: "Long Break", minutes: 15 },
};

export default function PomodoroPage() {
  const [mode, setMode] = useState<Mode>("focus");
  const [timeLeft, setTimeLeft] = useState(MODES.focus.minutes * 60);
  const [isActive, setIsActive] = useState(false);

  const switchMode = useCallback((newMode: Mode) => {
    setMode(newMode);
    setTimeLeft(MODES[newMode].minutes * 60);
    setIsActive(false);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      if (interval) clearInterval(interval);
      toast.success(`${MODES[mode].label} session completed!`);
      // Play a notification sound
      try {
        const audio = new Audio("/notification.mp3"); // Optional: if you add a sound file later
        audio.play().catch(() => {});
      } catch (e) {}
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setTimeLeft(MODES[mode].minutes * 60);
    setIsActive(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const totalTime = MODES[mode].minutes * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="max-w-md mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pomodoro</h1>
          <p className="text-muted-foreground">Focus and take breaks</p>
        </div>
      </div>

      <Card className="border-border/50 text-center">
        <CardHeader>
          <div className="flex justify-center gap-2 mb-4">
            {(Object.keys(MODES) as Mode[]).map((m) => (
              <Button
                key={m}
                variant={mode === m ? "default" : "secondary"}
                size="sm"
                onClick={() => switchMode(m)}
                className="rounded-full"
              >
                {MODES[m].label}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="relative flex items-center justify-center py-8">
            {/* Simple circular visualizer using progress, or just large text */}
            <div className="text-8xl font-bold tracking-tighter tabular-nums text-primary">
              {formatTime(timeLeft)}
            </div>
          </div>
          
          <Progress value={progress} className="h-2" />

          <div className="flex justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={toggleTimer}
              className={cn("w-32 rounded-full", isActive ? "bg-amber-500 hover:bg-amber-600 text-white" : "")}
            >
              {isActive ? (
                <>
                  <Pause className="w-5 h-5 mr-2" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" /> Start
                </>
              )}
            </Button>
            <Button size="lg" variant="outline" onClick={resetTimer} className="rounded-full w-14 p-0">
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
