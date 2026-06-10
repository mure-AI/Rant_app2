import type { AnalysisResult } from "@/types/analysis";

type ResultsSummaryProps = {
  analysis: AnalysisResult;
};

export function ResultsSummary({ analysis }: ResultsSummaryProps) {
  return (
    <section className="grid gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700">emotion</p>
          <h2 className="mt-2 text-4xl font-black text-stone-950">{analysis.emotion}</h2>
        </div>

        <span className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-stone-600">
          {analysis.safetyLevel}
        </span>
      </div>

      <div className="rounded-lg border border-stone-300 bg-white p-5">
        <h3 className="text-sm font-black uppercase tracking-[0.14em] text-stone-500">
          Problem type
        </h3>
        <p className="mt-3 leading-7 text-stone-700">{analysis.problemType}</p>
      </div>

      <div className="rounded-lg border border-stone-300 bg-white p-5">
        <h3 className="text-sm font-black uppercase tracking-[0.14em] text-stone-500">Summary</h3>
        <p className="mt-3 leading-7 text-stone-700">{analysis.summary}</p>
      </div>

      <div className="rounded-lg border border-stone-300 bg-white p-5">
        <h3 className="text-sm font-black uppercase tracking-[0.14em] text-stone-500">
          Likely problem
        </h3>
        <p className="mt-3 leading-7 text-stone-700">{analysis.likelyProblem}</p>
      </div>

      <div className="rounded-lg border border-stone-300 bg-white p-5">
        <h3 className="text-sm font-black uppercase tracking-[0.14em] text-stone-500">
          Why it might be happening
        </h3>
        <p className="mt-3 leading-7 text-stone-700">{analysis.whyItMightBeHappening}</p>
      </div>

      <div className="rounded-lg border border-stone-300 bg-white p-5">
        <h3 className="text-sm font-black uppercase tracking-[0.14em] text-stone-500">
          Next steps
        </h3>

        <ol className="mt-4 grid gap-3">
          {analysis.nextSteps.map((step, index) => (
            <li key={`${step}-${index}`} className="flex gap-3 leading-7 text-stone-700">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-stone-950 text-sm font-black text-white">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}