"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Copy, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Person = {
  id: string;
  name: string;
  paid: number;
};

type Transaction = {
  from: string;
  to: string;
  amount: number;
};

export default function SplitBillPage() {
  const [people, setPeople] = useLocalStorage<Person[]>("split-bill-people", [
    { id: "1", name: "", paid: 0 },
    { id: "2", name: "", paid: 0 },
  ]);

  const addPerson = () => {
    setPeople([...people, { id: crypto.randomUUID(), name: "", paid: 0 }]);
  };

  const removePerson = (id: string) => {
    if (people.length > 2) {
      setPeople(people.filter((p) => p.id !== id));
    } else {
      toast.error("You need at least 2 people to split a bill.");
    }
  };

  const updatePerson = (id: string, field: keyof Person, value: string | number) => {
    setPeople(
      people.map((p) => {
        if (p.id === id) {
          return { ...p, [field]: value };
        }
        return p;
      })
    );
  };

  const total = people.reduce((acc, curr) => acc + (curr.paid || 0), 0);
  const perPerson = people.length > 0 ? total / people.length : 0;

  // Calculate who owes who
  const calculateTransactions = (): Transaction[] => {
    const balances = people.map((p) => ({
      name: p.name || "Unnamed",
      balance: (p.paid || 0) - perPerson,
    }));

    const debtors = balances.filter((b) => b.balance < -1).sort((a, b) => a.balance - b.balance);
    const creditors = balances.filter((b) => b.balance > 1).sort((a, b) => b.balance - a.balance);

    const transactions: Transaction[] = [];

    let dIndex = 0;
    let cIndex = 0;

    while (dIndex < debtors.length && cIndex < creditors.length) {
      const debtor = debtors[dIndex];
      const creditor = creditors[cIndex];

      const amount = Math.min(Math.abs(debtor.balance), creditor.balance);

      transactions.push({
        from: debtor.name,
        to: creditor.name,
        amount,
      });

      debtor.balance += amount;
      creditor.balance -= amount;

      if (Math.abs(debtor.balance) < 1) dIndex++;
      if (creditor.balance < 1) cIndex++;
    }

    return transactions;
  };

  const transactions = calculateTransactions();

  const copyResult = () => {
    let result = `Split Bill Results\nTotal: Rp ${total.toLocaleString("id-ID")}\nPer Person: Rp ${perPerson.toLocaleString("id-ID")}\n\n`;
    if (transactions.length === 0) {
      result += "Everyone is settled up!";
    } else {
      transactions.forEach((t) => {
        result += `${t.from} owes ${t.to} Rp ${t.amount.toLocaleString("id-ID")}\n`;
      });
    }
    
    navigator.clipboard.writeText(result);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Split Bill</h1>
          <p className="text-muted-foreground">Divide expenses and calculate who owes who</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>People & Expenses</CardTitle>
          <CardDescription>Enter names and how much each person paid.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {people.map((person, index) => (
            <div key={person.id} className="flex items-center gap-3">
              <Input
                placeholder={`Person ${index + 1}`}
                value={person.name}
                onChange={(e) => updatePerson(person.id, "name", e.target.value)}
                className="flex-1"
              />
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Rp</span>
                <Input
                  type="number"
                  min="0"
                  step="1000"
                  placeholder="0"
                  value={person.paid || ""}
                  onChange={(e) => updatePerson(person.id, "paid", parseFloat(e.target.value) || 0)}
                  className="w-32 pl-9"
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removePerson(person.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={addPerson} className="w-full mt-2">
            <Plus className="w-4 h-4 mr-2" /> Add Person
          </Button>
        </CardContent>
      </Card>

      {(total > 0) && (
        <Card className="bg-muted/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Results</CardTitle>
              <Button variant="secondary" size="sm" onClick={copyResult}>
                <Copy className="w-4 h-4 mr-2" /> Copy
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center text-lg">
              <span className="text-muted-foreground">Total Spent</span>
              <span className="font-semibold">Rp {total.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between items-center text-lg">
              <span className="text-muted-foreground">Per Person</span>
              <span className="font-semibold">Rp {perPerson.toLocaleString("id-ID")}</span>
            </div>
            
            <Separator />

            <div>
              <h3 className="font-medium mb-4">Who owes who:</h3>
              {transactions.length === 0 ? (
                <p className="text-muted-foreground italic">Everyone is settled up!</p>
              ) : (
                <ul className="space-y-3">
                  {transactions.map((t, i) => (
                    <li key={i} className="flex justify-between items-center bg-background p-3 rounded-md border">
                      <span>
                        <span className="font-medium">{t.from}</span> owes <span className="font-medium">{t.to}</span>
                      </span>
                      <span className="font-semibold text-primary">Rp {t.amount.toLocaleString("id-ID")}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
