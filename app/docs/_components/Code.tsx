"use client";

import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard blocked — nothing to do */
        }
      }}
      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-[#B7C5BF] hover:bg-white/10 hover:text-white"
      aria-label="Copy code"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{copied ? <path d="M5 13l4 4L19 7" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>}</svg>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

/** A single code block with a title bar and copy button. */
export function CodeBlock({ code, title, lang }: { code: string; title?: string; lang?: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-lg border border-[#0F2A24] bg-[#0F2A24]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="font-mono text-xs text-[#B7C5BF]">{title ?? lang ?? ""}</span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#E7F0ED]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Tabbed code samples (curl / Node / Python …) — the GitHub-docs pattern. */
export function CodeTabs({ tabs }: { tabs: { label: string; code: string }[] }) {
  const [i, setI] = useState(0);
  const cur = tabs[i] ?? tabs[0];
  return (
    <div className="my-4 overflow-hidden rounded-lg border border-[#0F2A24] bg-[#0F2A24]">
      <div className="flex items-center justify-between border-b border-white/10 px-2">
        <div role="tablist" className="flex">
          {tabs.map((t, idx) => (
            <button
              key={t.label}
              role="tab"
              type="button"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`px-3 py-2 text-xs font-medium ${
                idx === i ? "border-b-2 border-[#7FD1B0] text-white" : "text-[#B7C5BF] hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <CopyButton text={cur.code} />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#E7F0ED]">
        <code>{cur.code}</code>
      </pre>
    </div>
  );
}
