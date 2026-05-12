"use client";

import { useEffect, useState } from "react";

import { auditEngine } from "@/utils/auditEngine";

export default function ResultsPage() {

  const [result, setResult] = useState<any>(null);
  const [summary, setSummary] = useState("");

  useEffect(() => {

    const savedData = localStorage.getItem("auditData");

    if (savedData) {

      const parsed = JSON.parse(savedData);

      const audit = auditEngine(
        parsed.tool,
        parsed.plan,
        Number(parsed.teamSize)
      );

      setResult(audit);

      fetch("/api/summary", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          tool: parsed.tool,
          plan: parsed.plan,
          teamSize: parsed.teamSize,
          savings: audit.savings,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          setSummary(data.summary);
        });
    }

  }, []);

  const createShareLink = () => {

    const shareData = encodeURIComponent(
      JSON.stringify({
        result,
        summary,
      })
    );

    const shareUrl =
      `${window.location.origin}/share?data=${shareData}`;

    window.open(shareUrl, "_blank");
  };

  if (!result) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-8 text-center">
          Audit Results
        </h1>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <h2 className="text-3xl font-semibold mb-6">
            Potential Savings
          </h2>

          <div className="grid gap-6">

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                Recommendation
              </h3>

              <p className="text-gray-300">
                {result.recommendation}
              </p>
            </div>

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                Monthly Savings
              </h3>

              <p className="text-4xl font-bold text-green-400">
                ${result.savings}
              </p>
            </div>

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                Why This Matters
              </h3>

              <p className="text-gray-300">
                {result.reason}
              </p>
            </div>

          </div>

        </div>

        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-2xl font-semibold mb-4">
            AI Summary
          </h2>

          <p className="text-gray-300 leading-8">
            {summary || "Generating AI insights..."}
          </p>

        </div>

        <button
          onClick={createShareLink}
          className="mt-8 w-full bg-white text-black py-4 rounded-2xl font-semibold hover:opacity-90 transition"
        >
          Copy Shareable Report Link
        </button>

      </div>

    </main>
  );
}