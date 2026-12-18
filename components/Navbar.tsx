"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Samples", href: "/#samples" },
  { label: "FAQ", href: "/#faq" },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-[#2E4365]/40 bg-[#131E32]/70 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-5"
      >
        {/* Left: Zoomio wordmark with logo */}
        <Link
          href="/#hero"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2 text-base font-semibold tracking-tight text-[#F8FAFC] transition-opacity duration-150 hover:opacity-90"
        >
          <img
            src="/logo.png"
            alt="Zoomio logo"
            className="h-6 w-6 object-contain"
          />
          <span>Zoomio</span>
        </Link>

        {/* Center: Desktop navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#94A3B8] transition-colors duration-150 ease-out hover:bg-[#2E4365]/25 hover:text-[#F8FAFC]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Actions + Mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full px-3.5 py-1.5 text-sm font-medium text-[#94A3B8] transition-all duration-150 ease-out hover:text-[#F8FAFC] active:scale-[0.97] md:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="hidden rounded-full bg-[#FF4D4D] px-4 py-1.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_20px_rgba(255,77,77,0.28)] transition-all duration-150 ease-out hover:bg-[#ff5e5e] active:scale-[0.97] md:inline-flex"
          >
            Start free
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2E4365]/40 bg-[#09101D]/60 text-[#F8FAFC] transition-transform duration-150 ease-out active:scale-[0.97] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer (< 768px) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-[#2E4365]/40 bg-[#131E32]/95 backdrop-blur-xl transition-all duration-200 md:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        style={{ transitionTimingFunction: "var(--ease-drawer)" }}
      >
        <div className="flex flex-col gap-1 p-4">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#94A3B8] transition-colors duration-150 hover:bg-[#2E4365]/25 hover:text-[#F8FAFC]"
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-2 flex items-center gap-2 border-t border-[#2E4365]/25 pt-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 rounded-full border border-[#2E4365]/40 px-4 py-2 text-center text-sm font-medium text-[#F8FAFC] transition-transform duration-150 active:scale-[0.97]"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileOpen(false)}
              className="flex-1 rounded-full bg-[#FF4D4D] px-4 py-2 text-center text-sm font-semibold text-[#F8FAFC] transition-transform duration-150 active:scale-[0.97]"
            >
              Start free
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
