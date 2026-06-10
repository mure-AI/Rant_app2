"use client";

import { useState } from "react";
import { createMockAnalysis } from "@/lib/mockAnalysis";
import type { AnalysisResult } from "@/types/analysis";
import { Disclaimer } from "./Disclaimer";
import { ResultsPlaceholder } from "./ResultsPlaceholder";
import { ResultsSummary } from "./ResultsSummary";
import { TextInputPanel } from "./TextInputPanel";
import { VoiceInputPanel } from "./VoiceInputPanel";

type InputMode = "text" | "voice";

export function RantWorkspace() {
  const [mode, setMode] = useState<InputMode>("text");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleTextSubmit(text: string) {
    setIsLoading(true);
    setStatus("Looking for the shape under the noise...");
    setAnalysis(null);

    await new Promise((resolve) => setTimeout(resolve, 900));

    const mockResult = createMockAnalysis(text);

    setAnalysis(mockResult);
    setStatus("Mock analysis ready.");
    setIsLoading(false);
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-6xl gap-6 px-4 pb-10 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
      <section className="rounded-lg border border-stone-300 bg-white/85 p-5 shadow-sm sm:p-7">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-700">
          private beta
        </p>

        <h1 className="mt-3 text-5xl font-black leading-none tracking-tight text-stone-950 sm:text-7xl">
          How is today going?
        </h1>

        <p className="mt-5 max-w-md text-lg leading-8 text-stone-700">
          Drop the thought before it chews through your afternoon. Rant will turn it into
          a clearer summary and a few doable next steps.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-2 rounded-full bg-stone-200 p-1">
          <button
            type="button"
            onClick={() => setMode("text")}
            className={`rounded-full px-4 py-3 text-sm font-black transition ${
              mode === "text" ? "bg-white shadow" : "text-stone-600"
            }`}
          >
            Text
          </button>

          <button
            type="button"
            onClick={() => setMode("voice")}
            className={`rounded-full px-4 py-3 text-sm font-black transition ${
              mode === "voice" ? "bg-white shadow" : "text-stone-600"
            }`}
          >
            Voice
          </button>
        </div>

        <div className="mt-6">
          {mode === "text" ? (
            <TextInputPanel disabled={isLoading} onSubmit={handleTextSubmit} />
          ) : (
            <VoiceInputPanel />
          )}
        </div>

        {status ? <p className="mt-4 text-sm font-bold text-stone-600">{status}</p> : null}

        <div className="mt-6">
          <Disclaimer />
        </div>
      </section>

      <section className="min-h-[420px] rounded-lg border border-stone-300 bg-white/70 p-5 shadow-sm sm:p-7">
        {analysis ? <ResultsSummary analysis={analysis} /> : <ResultsPlaceholder />}
      </section>
    </main>
  );
}