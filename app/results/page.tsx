"use client";

import { useEffect, useState } from "react";

import { auditEngine } from "@/utils/auditEngine";

export default function ResultsPage() {

  const [result, setResult] = useState<any>(null);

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
    }

  }, []);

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

      </div>

    </main>
  );
}