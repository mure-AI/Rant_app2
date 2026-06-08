export function TextInputPanel() {
  return (
    <form className="grid gap-3">
      <label htmlFor="rant-text" className="text-sm font-bold text-stone-700">
        Type what is on your mind
      </label>

      <textarea
        id="rant-text"
        rows={8}
        placeholder="Start messy. You can clean it up later."
        className="w-full resize-none rounded-lg border border-stone-300 bg-white p-4 text-base leading-7 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-stone-900 focus:ring-4 focus:ring-stone-200"
      />

      <button
        type="button"
        className="rounded-full bg-stone-950 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5"
      >
        Analyze text
      </button>
    </form>
  );
}