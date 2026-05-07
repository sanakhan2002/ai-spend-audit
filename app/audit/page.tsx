"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AuditPage() {

  const [tool, setTool] = useState("");
  const [plan, setPlan] = useState("");
  const [spend, setSpend] = useState("");
  const [teamSize, setTeamSize] = useState("");

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-4">
          AI Spend Audit
        </h1>

        <p className="text-gray-400 text-center mb-12">
          Enter your AI subscriptions and discover hidden savings.
        </p>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-8 space-y-6">

            <div>
              <label className="mb-2 block text-sm">
                AI Tool
              </label>

              <Input
                placeholder="ChatGPT, Cursor, Claude..."
                value={tool}
                onChange={(e) => setTool(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">
                Current Plan
              </label>

              <Input
                placeholder="Plus, Team, Business..."
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">
                Monthly Spend ($)
              </label>

              <Input
                type="number"
                placeholder="20"
                value={spend}
                onChange={(e) => setSpend(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">
                Team Size
              </label>

              <Input
                type="number"
                placeholder="5"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
              />
            </div>

       <Button
  type="button"
  className="w-full py-6 text-lg rounded-2xl cursor-pointer"
  onClick={() => {

    localStorage.setItem(
      "auditData",
      JSON.stringify({
        tool,
        plan,
        spend,
        teamSize,
      })
    );

    window.location.href = "/results";
  }}
>
  Generate Audit
</Button>
          </CardContent>
        </Card>

      </div>

    </main>
  );
}