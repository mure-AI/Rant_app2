import { Mic2 } from "lucide-react";

export function VoiceInputPanel() {
  return (
    <div className="grid gap-4">
      <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-6 text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-stone-950 text-white">
          <Mic2 size={24} aria-hidden="true" />
        </div>

        <h2 className="mt-4 text-xl font-black text-stone-950">Voice mode</h2>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-stone-600">
          Recording and transcription will come later. For now, this reserves the space and teaches the page structure.
        </p>

        <button
          type="button"
          className="mt-5 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-black text-stone-800 shadow-sm"
        >
          Start recording
        </button>
      </div>

      <textarea
        rows={5}
        placeholder="Your transcript will appear here later."
        className="w-full resize-none rounded-lg border border-stone-300 bg-white p-4 text-base leading-7 text-stone-900 outline-none placeholder:text-stone-400"
      />
    </div>
  );
}