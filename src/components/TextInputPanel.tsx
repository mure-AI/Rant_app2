"use client";

import { useState } from "react";

type TextInputPanelProps = {
  disabled: boolean;
  onSubmit: (text: string) => void;
};

const MINIMUM_LENGTH = 20;

export function TextInputPanel({ disabled, onSubmit }: TextInputPanelProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    const trimmedText = text.trim();

    if (!trimmedText) {
      setError("Type something first.");
      return;
    }

    if (trimmedText.length < MINIMUM_LENGTH) {
      setError(`Give Rant at least ${MINIMUM_LENGTH} characters so it has enough context.`);
      return;
    }

    setError("");
    onSubmit(trimmedText);
  }

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <div className="flex items-end justify-between gap-3">
        <label htmlFor="rant-text" className="text-sm font-bold text-stone-700">
          Type what is on your mind
        </label>

        <span className="text-xs font-bold text-stone-500">{text.trim().length} characters</span>
      </div>

      <textarea
        id="rant-text"
        rows={8}
        value={text}
        disabled={disabled}
        onChange={(event) => {
          setText(event.target.value);
          setError("");
        }}
        placeholder="Start messy. You can clean it up later."
        className="w-full resize-none rounded-lg border border-stone-300 bg-white p-4 text-base leading-7 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-stone-900 focus:ring-4 focus:ring-stone-200 disabled:cursor-not-allowed disabled:bg-stone-100"
      />

      {error ? <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}

      <button
        type="submit"
        disabled={disabled}
        className="rounded-full bg-stone-950 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-stone-400 disabled:hover:translate-y-0"
      >
        {disabled ? "Analyzing..." : "Analyze text"}
      </button>
    </form>
  );
}