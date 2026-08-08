"use client";

import { useState } from "react";
import { getSource } from "@/data/sources";

export function SourceCitation({ sourceId }: { sourceId: string }) {
  const [open, setOpen] = useState(false);
  const source = getSource(sourceId);
  if (!source) return null;

  return (
    <span className="relative inline-block ml-1.5 align-super">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        aria-label={`Source: ${source.organization}`}
        className="text-[10px] text-crimson-500 hover:text-crimson-300 border border-crimson-700/50 rounded-full w-4 h-4 inline-flex items-center justify-center font-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson-300"
      >
        i
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 w-56 p-3 bg-ink-800 border border-cream-600/20 rounded-sm text-left shadow-lg not-italic normal-case"
        >
          <span className="block text-xs text-cream-100 font-body font-medium mb-1">
            {source.organization}
          </span>
          <span className="block text-[11px] text-cream-500 font-body leading-snug mb-2">
            {source.title}
          </span>
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-crimson-400 hover:text-crimson-300 underline font-body"
          >
            View source →
          </a>
        </span>
      )}
    </span>
  );
}
