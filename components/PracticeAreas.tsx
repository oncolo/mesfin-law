"use client";
import { FadeUp, StaggerContainer, StaggerItem } from "./Animate";

const AREAS = [
  {
    n: "01",
    title: "Property Rights and Real Estate",
    desc: "Legal representation for property ownership, land rights, real estate transactions and conveyancing.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Mining and Energy",
    desc: "Legal services for mining, oil, gas, and energy sector clients across Ethiopia.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Litigation and Dispute",
    desc: "Strategic litigation and alternative dispute resolution before all courts and tribunals.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    n: "04",
    title: "Intellectual Property",
    desc: "Trade mark registration, patent agency, copyright protection and IP dispute resolution.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    n: "05",
    title: "Criminal Defense",
    desc: "Vigorous defense for individuals and entities facing criminal charges at all levels.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    n: "06",
    title: "Labour and Employment",
    desc: "Advising and representing employers and employees on all aspects of labour and employment law.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    n: "07",
    title: "Mergers and Acquisitions",
    desc: "Legal advisory for corporate mergers, acquisitions, private equity and company restructuring.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    n: "08",
    title: "Insurance",
    desc: "Legal counsel for insurance companies, policyholders and insurance dispute resolution.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m-4-8a9 9 0 100 18A9 9 0 0012 4z" />
      </svg>
    ),
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice" className="border-t hairline bg-ink-900 py-20 text-ink-50">
      <div className="mx-auto max-w-6xl px-6">

        <FadeUp>
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-400">
            What We Do
          </p>
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <h2 className="font-display text-3xl leading-snug sm:text-4xl">Practice Areas</h2>
            <p className="font-body text-sm leading-relaxed text-ink-100/65 max-w-md">
              Legal aid is essential to guaranteeing equal access to justice for all, as provided for by International Convention on Human Rights regarding criminal law cases.
            </p>
          </div>
        </FadeUp>
        <StaggerContainer className="grid gap-px bg-brass-400/10 overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => (
            <StaggerItem key={area.n}>
              <div className="group bg-ink-900 p-8 transition-colors hover:bg-brass-400/5 flex flex-col gap-4 h-full">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brass-400/30 text-brass-400 group-hover:bg-brass-400/10 transition-colors">
                  {area.icon}
                </div>
                <span className="font-display text-2xl text-brass-400/20 group-hover:text-brass-400/40 transition-colors">
                  {area.n}
                </span>
              </div>
              <div>
                <h3 className="font-display text-base text-ink-50">{area.title}</h3>
                <p className="mt-1 font-body text-xs text-brass-400/70">Legal Service</p>
              </div>
              <p className="font-body text-sm leading-relaxed text-ink-100/55 mt-auto">
                {area.desc}
              </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
