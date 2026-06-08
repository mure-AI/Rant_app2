export function ResultsPlaceholder() {
  return (
    <section className="min-h-[420px] rounded-lg border border-stone-300 bg-white/70 p-5 shadow-sm sm:p-7">
      <div className="flex h-full min-h-[420px] items-center justify-center rounded-lg border border-dashed border-stone-300 p-8 text-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700">
            waiting room
          </p>

          <h2 className="mt-3 text-3xl font-black text-stone-950">
            Your clarity will land here.
          </h2>

          <p className="mt-3 max-w-md leading-7 text-stone-600">
            Use text or voice. Once Rant has enough context, it will show the emotion,
            likely problem, and next steps.
          </p>
        </div>
      </div>
    </section>
  );
}