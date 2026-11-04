"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DOCS_NAV } from "@/app/docs/nav";

/** Left navigation for /docs. Collapses behind a button on small screens. */
export function DocsSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav aria-label="Documentation" className="space-y-6">
      {DOCS_NAV.map((section) => (
        <div key={section.title}>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6A7A73]">
            {section.title}
          </p>
          <ul className="space-y-0.5">
            {section.links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                      active
                        ? "bg-[#EAF2EE] font-semibold text-[#01463A]"
                        : "text-[#3C4C47] hover:bg-[#F5F8F6] hover:text-[#0F2A24]"
                    }`}
                  >
                    {l.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#D7E0DB] bg-white px-3 py-1.5 text-sm font-medium text-[#0F2A24] lg:hidden"
        aria-expanded={open}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg> Menu
      </button>
      {open && <div className="mb-6 rounded-lg border border-[#D7E0DB] bg-white p-3 lg:hidden">{nav}</div>}
      <div className="hidden lg:block">{nav}</div>
    </>
  );
}
