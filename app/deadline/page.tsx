"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowLeft, Trash2, CalendarPlus, Clock } from "lucide-react";
import Link from "next/link";
import { format, differenceInDays, isPast, isToday, parseISO } from "date-fns";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type DeadlineTask = {
  id: string;
  title: string;
  date: string;
};

export default function DeadlinePage() {
  const [tasks, setTasks] = useLocalStorage<DeadlineTask[]>("deadline-tasks", []);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) {
      toast.error("Please provide both a title and a date.");
      return;
    }

    const task: DeadlineTask = {
      id: crypto.randomUUID(),
      title: newTitle.trim(),
      date: newDate,
    };

    setTasks([...tasks, task]);
    setNewTitle("");
    setNewDate("");
    toast.success("Deadline added!");
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const getCountdownText = (dateStr: string) => {
    const targetDate = parseISO(dateStr);
    
    if (isToday(targetDate)) {
      return <span className="text-amber-500 font-medium">Due today</span>;
    }

    if (isPast(targetDate)) {
      const days = Math.abs(differenceInDays(new Date(), targetDate));
      return <span className="text-destructive font-medium">Overdue by {days} day{days !== 1 ? 's' : ''}</span>;
    }

    const days = differenceInDays(targetDate, new Date()) + 1;
    return <span className="text-muted-foreground">{days} day{days !== 1 ? 's' : ''} left</span>;
  };

  const sortedTasks = [...tasks].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Deadline Reminder</h1>
          <p className="text-muted-foreground">Keep track of important dates and countdowns</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Deadline</CardTitle>
          <CardDescription>What's coming up and when is it due?</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={addTask} className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="Task title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1"
            />
            <Input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="sm:w-[200px]"
            />
            <Button type="submit">
              <CalendarPlus className="w-4 h-4 mr-2" /> Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3 mt-8">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Upcoming Deadlines
        </h3>
        
        {sortedTasks.length === 0 ? (
          <div className="text-center p-8 border border-dashed rounded-lg text-muted-foreground">
            No deadlines tracked yet. Add one above!
          </div>
        ) : (
          <ul className="space-y-3">
            {sortedTasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between p-4 bg-card border rounded-lg hover:shadow-sm transition-shadow group">
                <div className="flex flex-col">
                  <span className="font-medium text-lg">{task.title}</span>
                  <div className="flex items-center gap-2 text-sm">
                    {getCountdownText(task.date)}
                    <span className="text-muted-foreground/50">•</span>
                    <span className="text-muted-foreground">{format(parseISO(task.date), "MMM d, yyyy")}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
