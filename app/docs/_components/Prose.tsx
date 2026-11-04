import Link from "next/link";
import type { ReactNode } from "react";
import { ALL_DOC_LINKS } from "@/app/docs/nav";

/** Slug for heading anchors. */
export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function DocPage({
  title,
  lede,
  path,
  toc,
  children,
}: {
  title: string;
  lede?: string;
  path: string;
  toc?: string[];
  children: ReactNode;
}) {
  const idx = ALL_DOC_LINKS.findIndex((l) => l.href === path);
  const prev = idx > 0 ? ALL_DOC_LINKS[idx - 1] : null;
  const next = idx >= 0 && idx < ALL_DOC_LINKS.length - 1 ? ALL_DOC_LINKS[idx + 1] : null;
  return (
    <div className="flex gap-10">
      <article className="min-w-0 max-w-3xl flex-1">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-[#0F2A24]">{title}</h1>
        {lede && <p className="mt-2 text-[15px] leading-relaxed text-[#5B6B66]">{lede}</p>}
        <div className="docs-prose mt-8">{children}</div>
        <div className="mt-14 flex justify-between gap-4 border-t border-[#EAEFEC] pt-6 text-sm">
          {prev ? (
            <Link href={prev.href} className="text-[#01463A] hover:underline">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.href} className="text-[#01463A] hover:underline">
              {next.title} →
            </Link>
          )}
        </div>
      </article>
      {toc && toc.length > 0 && (
        <aside className="hidden w-52 shrink-0 xl:block">
          <div className="sticky top-24">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6A7A73]">On this page</p>
            <ul className="space-y-1.5 border-l border-[#EAEFEC] text-[13px]">
              {toc.map((t) => (
                <li key={t}>
                  <a href={`#${slug(t)}`} className="-ml-px block border-l border-transparent pl-3 text-[#5B6B66] hover:border-[#01463A] hover:text-[#0F2A24]">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </div>
  );
}

export function H2({ children }: { children: string }) {
  const id = slug(children);
  return (
    <h2 id={id} className="group mt-12 mb-3 scroll-mt-24 border-b border-[#EAEFEC] pb-2 text-xl font-semibold text-[#0F2A24]">
      {children}
      <a href={`#${id}`} className="ml-2 text-[#B7C5BF] opacity-0 group-hover:opacity-100" aria-label="Link to section">
        #
      </a>
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 mb-2 text-base font-semibold text-[#0F2A24]">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="my-3 text-[15px] leading-relaxed text-[#3C4C47]">{children}</p>;
}

export function C({ children }: { children: ReactNode }) {
  return <code className="rounded bg-[#EEF2F0] px-1.5 py-0.5 font-mono text-[13px] text-[#0F2A24]">{children}</code>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="my-3 list-disc space-y-1.5 pl-6 text-[15px] leading-relaxed text-[#3C4C47]">{children}</ul>;
}

const CALLOUT = {
  note: "border-[#C6D9E8] bg-[#EAF1F7] text-[#2C5F8A]",
  tip: "border-[#CFE3DA] bg-[#E7F0ED] text-[#0E5C44]",
  warning: "border-[#EBD9AE] bg-[#F6EFDD] text-[#7A5410]",
} as const;

export function Callout({ kind = "note", title, children }: { kind?: keyof typeof CALLOUT; title?: string; children: ReactNode }) {
  return (
    <div className={`my-5 rounded-lg border px-4 py-3 text-sm leading-relaxed ${CALLOUT[kind]}`}>
      {title && <p className="mb-1 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}

const METHOD = {
  GET: "bg-[#EAF1F7] text-[#2C5F8A]",
  POST: "bg-[#E7F0ED] text-[#0E7C5A]",
  DELETE: "bg-[#F7E9E3] text-[#B4462F]",
} as const;

/** Endpoint signature line, e.g. `POST /orders` + required scope. */
export function Endpoint({ method, path, scope }: { method: keyof typeof METHOD; path: string; scope?: string }) {
  return (
    <div className="my-4 flex flex-wrap items-center gap-3 rounded-lg border border-[#D7E0DB] bg-[#FCFDFC] px-4 py-3">
      <span className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${METHOD[method]}`}>{method}</span>
      <code className="font-mono text-sm text-[#0F2A24]">{path}</code>
      {scope && (
        <span className="ml-auto text-xs text-[#5B6B66]">
          Scope <code className="rounded bg-[#EEF2F0] px-1.5 py-0.5 font-mono text-[#0F2A24]">{scope}</code>
        </span>
      )}
    </div>
  );
}

export type Param = { name: string; type: string; required?: boolean; desc: ReactNode };

export function Params({ rows, title = "Parameters" }: { rows: Param[]; title?: string }) {
  return (
    <div className="my-5 overflow-x-auto rounded-lg border border-[#D7E0DB]">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#FCFDFC] text-xs text-[#5B6B66]">
          <tr>
            <th className="px-4 py-2 font-semibold">{title}</th>
            <th className="px-4 py-2 font-semibold">Type</th>
            <th className="px-4 py-2 font-semibold">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-t border-[#EAEFEC] align-top">
              <td className="px-4 py-2.5 whitespace-nowrap">
                <code className="font-mono text-[13px] font-semibold text-[#0F2A24]">{r.name}</code>
                {r.required && <span className="ml-2 text-[11px] font-semibold uppercase text-[#B4462F]">required</span>}
              </td>
              <td className="px-4 py-2.5 font-mono text-[12px] text-[#5B6B66] whitespace-nowrap">{r.type}</td>
              <td className="px-4 py-2.5 text-[#3C4C47]">{r.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Simple two+ column reference table. */
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="my-5 overflow-x-auto rounded-lg border border-[#D7E0DB]">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#FCFDFC] text-xs text-[#5B6B66]">
          <tr>{head.map((h) => <th key={h} className="px-4 py-2 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-[#EAEFEC] align-top">
              {r.map((c, j) => <td key={j} className="px-4 py-2.5 text-[#3C4C47]">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
