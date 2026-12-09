"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function Composer({
  placeholder,
  onSubmit,
}: {
  placeholder: string;
  onSubmit: (text: string) => void;
}) {
  const [text, setText] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) onSubmit(text.trim());
      }}
      className="flex items-end gap-2 rounded-3xl border border-line bg-white p-2.5"
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        placeholder={placeholder}
        aria-label={placeholder}
        className="max-h-36 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-warm-gray"
      />
      <button
        type="submit"
        aria-label="Start analysis"
        disabled={!text.trim()}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition hover:opacity-90 disabled:opacity-40"
      >
        <Sparkles size={18} />
      </button>
    </form>
  );
}