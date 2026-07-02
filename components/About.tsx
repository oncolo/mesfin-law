"use client";
import { FadeUp, FadeLeft, FadeRight, StaggerContainer, StaggerItem, CountUp } from "./Animate";

const STATS = [
  { value: "20+", label: "Years Experience" },
  { value: "100+", label: "Happy Clients" },
  { value: "100%", label: "Positive Results" },
];

const SUPPORTING_STAFF = [
  "Office Manager", "Executive Secretary", "Liaison Officers",
  "Execution Officers", "Auditors", "Accountant",
];

const SERVICE_DELIVERY = [
  "Answering telephone calls within 15 seconds of ringing.",
  "Returning telephone calls within the same working day.",
  "Acknowledging receipt of emails & instructions within 24 hours of receipt.",
  "Replying to routine correspondences within two days of receipt.",
  "Preparation of standard form documentation within two days of receipt of instructions.",
];

const SECTIONS = [
  {
    id: "why-choose-us",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>),
    title: "Why Choose Us",
    content: "We have a reputation for providing an exceptional legal service. We are renowned for our commitment to excellence and for our ability to find innovative solutions to the most complex of legal problems. Our clients recognize and value this. To-date, Mesfin Getachew and Associates Law Office continues to distinguish itself as a top-rated business law office. Our clients are leading local and multinational organizations across transportation, mining, insurance, real estate, private equity, agribusiness, healthcare, IT and manufacturing sectors.",
  },
  {
    id: "business-registration",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>),
    title: "Business Registration",
    bullets: [
      "Registered at Federal Democratic Republic of Ethiopia General Attorney office since 2004.",
      "Advocacy License Number: 627/98",
      "Registered Patent Agent — Ethiopian Intellectual Property Office License No. 32/11",
      "Tax Registration Number: 0002247143",
      "VAT Registered: ET 10352800821",
    ],
  },
  {
    id: "office-facility",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>),
    title: "Office Facility",
    content: "Well-furnished and high standard office for contact point and customer service. We offer a private room for high-level personal litigation issues. Facilities available for one-to-one legal advisory work. We also keep all customers' court and related documents for more than a decade and deliver both the original and a copy of any sort of documents upon request.",
  },
  {
    id: "pro-bono",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>),
    title: "Pro-Bono Services",
    content: "Mesfin Getachew and Associates Law Office offers pro-bono legal litigation and advisory services for more than 200 hours per year.",
  },
  {
    id: "legal-team",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>),
    title: "Composition of Legal Team",
    content: "Mesfin Getachew Molla is a leading commercial/financial services sector and civil case practitioner in Ethiopia. He holds a Bachelor of Laws degree from Addis Ababa University, is a registered Trade Mark agent (ID No. 33/11), and is a member of the Ethiopian Law Society, Ethiopian Lawyers Association and the International Bar Association. The Associates specialize in commercial dispute resolution, arbitration, real estate and conveyancing, with landmark cases in banking, contract, tort and constitutional law.",
  },
  {
    id: "billing",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>),
    title: "Billing",
    content: "The law office's billing policy is favorable and tailored to suit our clients' needs. Our approach is both flexible and transparent, and funds are accounted for at the end of each assignment. We issue a VAT receipt for every single payment, authenticated from the Federal Democratic Republic Ministry of Revenue.",
  },
  {
    id: "service-delivery",
    icon: (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>),
    title: "Service Delivery",
    content: "Mesfin Getachew and Associates Law Office recognizes the value of efficient, effective and quality services. We are guided by our core values of integrity, teamwork, quality/diligence and commitment.",
    bullets: SERVICE_DELIVERY,
  },
];

export default function About() {
  return (
    <section id="about" className="border-t hairline py-20">
      <div className="mx-auto max-w-6xl px-6">

        <FadeUp>
          <p className="mb-2 font-body text-xs text-ink-700/50 dark:text-ink-100/40">
            Home &rsaquo; About Us
          </p>
        </FadeUp>

        <div id="about-company" className="mb-14">
          <FadeUp>
            <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-600">About the Company</p>
          </FadeUp>
          <div className="grid gap-10 md:grid-cols-[320px_1fr] md:items-start">
            <FadeLeft>
              <div className="relative overflow-hidden rounded-2xl border hairline aspect-[4/5] sm:aspect-[3/4] mx-auto w-full max-w-sm md:max-w-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gallery/Mesfin-Getachew.jpg" alt="Mesfin Getachew" className="h-full w-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink-900/80 to-transparent px-4 py-4">
                  <p className="font-display text-sm text-ink-50">Mesfin Getachew Molla</p>
                  <p className="font-body text-xs text-brass-400">Founder &amp; Main Attorney</p>
                </div>
              </div>
            </FadeLeft>
            <FadeRight>
              <div>
                <h2 className="font-display text-3xl leading-snug sm:text-4xl max-w-3xl">
                  Mesfin Getachew and Associates Law Office
                </h2>
                <p className="mt-6 font-body leading-relaxed text-ink-700 dark:text-ink-100/80">
                  An Ethiopian Law Office providing various legal services to Corporate and Private Clients in Addis Ababa and all over Ethiopia.
                </p>
                <p className="mt-4 font-body leading-relaxed text-ink-700 dark:text-ink-100/80">
                  Formed in 2004 by Mesfin Getachew Molla, a distinguished legal practitioner. Uniquely positioned as a pioneering civil, labor, patent/Trade Mark and commercial legal practice, we have had a varied and prestigious client base from the very beginning and continue to maintain our position as one of the leading Law Offices in the Federal Democratic Republic of Ethiopia.
                </p>
                <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t hairline pt-8 max-w-md">
                  {STATS.map((s, i) => (
                    <div key={s.label}>
                      <CountUp value={s.value} delay={i * 0.15} />
                      <p className="mt-1 font-body text-xs text-ink-700/70 dark:text-ink-100/60">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeRight>
          </div>
        </div>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {SECTIONS.map((sec) => (
            <StaggerItem key={sec.id}>
              <div id={sec.id} className="rounded-2xl border hairline p-8 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-400/15 text-brass-600 dark:text-brass-400 shrink-0">
                    {sec.icon}
                  </div>
                  <h3 className="font-display text-lg">{sec.title}</h3>
                </div>
                {sec.content && (
                  <p className="font-body text-sm leading-relaxed text-ink-700 dark:text-ink-100/70">{sec.content}</p>
                )}
                {sec.bullets && (
                  <ul className="mt-3 space-y-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 font-body text-sm text-ink-700 dark:text-ink-100/70">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brass-400 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp>
          <div id="supporting-staff" className="mt-6 rounded-2xl border hairline p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-400/15 text-brass-600 dark:text-brass-400 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-display text-lg">Supporting Staff</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {SUPPORTING_STAFF.map((s) => (
                <div key={s} className="rounded-xl border border-brass-400/20 px-4 py-3 text-center">
                  <p className="font-body text-xs text-ink-700 dark:text-ink-100/70">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
