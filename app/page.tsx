import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">

        <h1 className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight">
          Stop Overspending on AI Tools
        </h1>

        <p className="text-gray-400 text-lg mt-6 max-w-2xl">
          Audit your ChatGPT, Claude, Cursor and AI subscriptions in seconds.
          Discover cheaper plans, better alternatives, and hidden savings.
        </p>

        <div className="mt-10">
          <Button className="text-lg px-8 py-6 rounded-2xl">
            Audit My AI Spend
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-20 max-w-6xl mx-auto">

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-3">
              Instant Savings Audit
            </h2>

            <p className="text-gray-400">
              Find where your startup is wasting money on AI subscriptions.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-3">
              AI-Powered Insights
            </h2>

            <p className="text-gray-400">
              Personalized recommendations powered by LLM summaries.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-3">
              Shareable Reports
            </h2>

            <p className="text-gray-400">
              Generate public audit reports with beautiful previews.
            </p>
          </CardContent>
        </Card>

      </section>

    </main>
  );
}