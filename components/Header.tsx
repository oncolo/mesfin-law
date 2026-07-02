"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const ABOUT_SUB = [
  { href: "/#about-company", label: "About the Company" },
  { href: "/#our-team", label: "Our Team" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#prominent-clients", label: "Prominent Clients" },
];

const LINKS = [
  { href: "/", label: "Home", sub: null },
  { href: "/#about", label: "About Us", sub: ABOUT_SUB },
  { href: "/#practice", label: "Practice Area", sub: null },
  { href: "/#publications", label: "Publications", sub: null },
  { href: "/#contact", label: "Contact", sub: null },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const nextTheme = !isDark ? "dark" : "light";
    setIsDark(!isDark);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("mesfin-theme", nextTheme);
  }

  function openAbout() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setAboutOpen(true);
  }
  function closeAbout() {
    timeoutRef.current = setTimeout(() => setAboutOpen(false), 150);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b hairline bg-ink-50/95 dark:bg-ink-900/95 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-2">

        {/* Logo */}
        <a href="#top" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/MGlogo.png" alt="MG Logo" width={80} height={80} className="h-12 w-auto shrink-0 object-contain" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {LINKS.map((link) =>
            link.sub ? (
              <div key={link.href} className="relative" onMouseEnter={openAbout} onMouseLeave={closeAbout}>
                <button
                  onClick={() => setAboutOpen((v) => !v)}
                  className="flex items-center gap-1 font-body text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-brass-400 transition-colors"
                >
                  {link.label}
                  <svg className={`w-3 h-3 transition-transform ${aboutOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {aboutOpen && (
                  <div onMouseEnter={openAbout} onMouseLeave={closeAbout} className="absolute top-full left-0 mt-2 w-52 rounded-xl border hairline bg-ink-50 dark:bg-ink-800 shadow-lg overflow-hidden">
                    {link.sub.map((s) => (
                      <a key={s.href} href={s.href} onClick={() => setAboutOpen(false)}
                        className="block px-5 py-3 font-body text-sm text-ink-700 dark:text-ink-100 hover:bg-brass-400/10 hover:text-brass-400 transition-colors border-b last:border-0 hairline">
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a key={link.href} href={link.href}
                className="font-body text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-brass-400 transition-colors">
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 text-ink-700 dark:text-ink-100 hover:text-brass-400 transition-colors rounded-full bg-brass-400/10" aria-label="Toggle Dark Mode">
            {isDark ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden flex flex-col gap-1.5 p-1 ml-2" aria-label="Toggle menu">
            <span className={`block h-0.5 w-6 bg-ink-900 dark:bg-ink-50 transition-transform duration-200 ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink-900 dark:bg-ink-50 transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink-900 dark:bg-ink-50 transition-transform duration-200 ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="md:hidden border-t hairline bg-ink-50/95 dark:bg-ink-900/95 px-6 py-4 flex flex-col gap-1 transition-colors duration-500">
          {LINKS.map((link) => (
            <div key={link.href}>
              {link.sub ? (
                <button
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className="flex w-full items-center justify-between py-2.5 font-body text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-brass-400 transition-colors"
                >
                  <span>{link.label}</span>
                  <svg className={`w-4 h-4 transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <a href={link.href} onClick={() => setMobileOpen(false)}
                  className="block py-2.5 font-body text-sm font-medium text-ink-700 dark:text-ink-100 hover:text-brass-400 transition-colors">
                  {link.label}
                </a>
              )}
              {link.sub && mobileAboutOpen && (
                <div className="pl-4 flex flex-col gap-1 mb-1 overflow-hidden transition-all duration-300">
                  {link.sub.map((s) => (
                    <a key={s.href} href={s.href} onClick={() => { setMobileOpen(false); setMobileAboutOpen(false); }}
                      className="block py-2 font-body text-sm text-ink-700/70 dark:text-ink-100/70 hover:text-brass-400 transition-colors">
                      — {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

        </nav>
      )}
    </header>
  );
}
