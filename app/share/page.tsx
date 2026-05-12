"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ShareContent() {
  const searchParams = useSearchParams();

  const rawData = searchParams.get("data");

  if (!rawData) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Report not found
      </main>
    );
  }

  const data = JSON.parse(decodeURIComponent(rawData));

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-center">
          Shared Audit Report
        </h1>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Recommendation
              </h2>

              <p className="text-gray-300">
                {data.result.recommendation}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Savings
              </h2>

              <p className="text-green-400 text-4xl font-bold">
                ${data.result.savings}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-2">
                AI Summary
              </h2>

              <p className="text-gray-300 leading-8">
                {data.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ShareContent />
    </Suspense>
  );
}