"use client";
import { useState } from "react";

const TEAM = [
  { name: "Mesfin Getachew", role: "Founder & Senior Partner", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=70" },
  { name: "Selam Tesfaye", role: "Senior Associate", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=70" },
  { name: "Dawit Alemu", role: "Legal Advisor", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=70" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=70",
];

const CLIENTS = [
  "Ethio Telecom", "CBE", "Ethiopian Airlines", "Dashen Bank", "Awash Bank", "MIDROC Ethiopia",
];

const TABS = ["About the Company", "Our Team", "Gallery", "Popular Customers"] as const;
type Tab = typeof TABS[number];

export default function AboutTabs() {
  const [tab, setTab] = useState<Tab>("About the Company");

  return (
    <section id="about-tabs" className="border-t hairline bg-ink-900 text-ink-50">
      {/* Tab bar */}
      <div className="mx-auto flex max-w-6xl gap-1 px-6 pt-0 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`whitespace-nowrap px-5 py-3 font-body text-sm transition-colors border-b-2 ${
              tab === t
                ? "border-brass-400 text-brass-400"
                : "border-transparent text-ink-100/60 hover:text-brass-400"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="border-t border-brass-400/20">
        <div className="mx-auto max-w-6xl px-6 py-12">

          {tab === "About the Company" && (
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h3 className="font-display text-2xl text-ink-50 leading-snug mb-4">
                  Making Justice Accessible to All
                </h3>
                <p className="font-body text-sm leading-relaxed text-ink-100/75">
                  Mesfin Law Office was established in 2010 and is committed to providing high-quality legal services to individuals and businesses. The firm has a special focus on the areas of contract, property, family, and business litigation.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { v: "14+", l: "Years of Experience" },
                  { v: "320+", l: "Completed Cases" },
                  { v: "98%", l: "Customer Satisfaction" },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl border border-brass-400/20 p-4 text-center">
                    <p className="font-display text-2xl text-brass-400">{s.v}</p>
                    <p className="font-body text-xs text-ink-100/60 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "Our Team" && (
            <div className="grid gap-6 sm:grid-cols-3">
              {TEAM.map((m) => (
                <div key={m.name} className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.img} alt={m.name} className="h-14 w-14 rounded-full object-cover grayscale border border-brass-400/30" />
                  <div>
                    <p className="font-display text-sm text-ink-50">{m.name}</p>
                    <p className="font-body text-xs text-brass-400 mt-0.5">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "Gallery" && (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {GALLERY.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt="" className="aspect-square w-full rounded-lg object-cover grayscale hover:grayscale-0 transition-all duration-300" />
              ))}
            </div>
          )}

          {tab === "Popular Customers" && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {CLIENTS.map((c) => (
                <div key={c} className="flex items-center justify-center rounded-xl border border-brass-400/20 px-4 py-5 text-center">
                  <p className="font-display text-sm text-ink-100/80">{c}</p>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
