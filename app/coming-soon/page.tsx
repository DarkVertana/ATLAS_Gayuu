import type { Metadata } from "next";
import Link from "next/link";
import SolidHeader from "../components/SolidHeader";

// Every link into the app lands here until NEXT_PUBLIC_APP_LAUNCHED=true
// (see app/lib/appUrl.ts). Kept out of search results.
export const metadata: Metadata = {
  title: "Coming soon | Atlas Screening",
  description: "Online ordering for Atlas Screening is coming soon.",
  robots: { index: false, follow: true },
};

export default function ComingSoon() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SolidHeader />
      <main
        id="main"
        className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-6 pt-40 pb-28 sm:pt-56 sm:pb-40"
      >
        <div className="max-w-lg w-full text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#058B74] mb-4">
            Under maintenance
          </p>

          <h1 className="text-gray-900 text-3xl md:text-5xl font-bold leading-tight mb-4">
            Coming soon
          </h1>

          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            Online ordering and client accounts aren&apos;t open yet. We&apos;re getting everything ready
            for launch. To talk about screening for your organization in the meantime, contact our team.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#01463A] text-white px-6 py-3 min-h-[44px] rounded-lg text-sm font-semibold hover:bg-[#01463A]/90 transition-all duration-200 hover:shadow-lg hover:shadow-[#01463A]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#058B74] focus-visible:ring-offset-2"
            >
              Contact us
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg border border-[#01463A]/25 text-[#01463A] text-sm font-semibold hover:bg-[#01463A]/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#058B74] focus-visible:ring-offset-2"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
