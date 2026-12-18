import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FooterCta() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-[#2E4365]/45 bg-[#131E32] px-5 py-12 text-center shadow-[0_0_60px_rgba(46,67,101,0.18)] sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2E4365] to-transparent"
        />

        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2E4365]/40 bg-[#09101D]/70 px-3 py-1 font-mono text-[11px] tracking-wider text-[#94A3B8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D4D]" />
          START IN MINUTES
        </span>

        <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Ready to build your own tour?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base text-[#94A3B8]">
          Sign in and publish your first tour today.
        </p>

        <div className="mt-7 flex justify-center sm:mt-8">
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4D4D] px-6 py-3 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(255,77,77,0.32)] transition-all duration-150 ease-out hover:bg-[#ff5e5e] active:scale-[0.97] sm:w-auto"
          >
            Sign in to get started
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#2E4365]/25 pt-6 text-xs text-[#94A3B8] sm:flex-row">
        <p className="font-mono">© 2026 Zoomio</p>
        <p className="font-mono text-[11px] text-[#94A3B8]/80">
          360° VIRTUAL TOUR STUDIO
        </p>
      </div>
    </footer>
  );
}
