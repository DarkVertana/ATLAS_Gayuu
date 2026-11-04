import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DocsSidebar } from "@/app/docs/_components/DocsSidebar";

export const metadata: Metadata = {
  title: { default: "Atlas Screening API Docs", template: "%s · Atlas Screening API" },
  description:
    "Build background screening into your product with the Atlas Screening API: orders, candidate invitations, reports, webhooks and a front-end UI kit.",
};

/** Public developer documentation shell — GitHub-docs layout in the Atlas design language. */
export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-20 border-b border-[#D7E0DB] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 sm:px-6">
          <Link href="/docs" className="flex items-center gap-3">
            <Image src="/assets/atlas-logo.svg" alt="Atlas Screening" width={62} height={41} className="h-9 w-auto" priority />
            <span className="hidden border-l border-[#D7E0DB] pl-3 text-sm font-semibold text-[#0F2A24] sm:inline">
              Developers
            </span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 text-sm">
            <Link href="/docs/quickstart" className="rounded-md px-3 py-1.5 text-[#3C4C47] hover:bg-[#F5F8F6]">Quickstart</Link>
            <Link href="/docs/orders" className="hidden rounded-md px-3 py-1.5 text-[#3C4C47] hover:bg-[#F5F8F6] sm:inline">API reference</Link>
            <Link href="/docs/ui-kit" className="hidden rounded-md px-3 py-1.5 text-[#3C4C47] hover:bg-[#F5F8F6] md:inline">UI kit</Link>
            <a href="mailto:support@atlasscreening.com" className="ml-1 rounded-lg bg-[#01463A] px-3.5 py-1.5 font-semibold text-white hover:bg-[#013329]">
              Get API access
            </a>
          </nav>
        </div>
      </header>
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10 lg:py-10">
        <aside className="w-full shrink-0 lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:w-60 lg:overflow-y-auto">
          <DocsSidebar />
        </aside>
        <main className="min-w-0 flex-1 lg:pl-2">{children}</main>
      </div>
      <footer className="border-t border-[#EAEFEC] py-6 text-center text-xs text-[#6A7A73]">
        © {new Date().getFullYear()} Atlas Screening · <a href="mailto:support@atlasscreening.com" className="hover:underline">support@atlasscreening.com</a>
      </footer>
    </div>
  );
}
