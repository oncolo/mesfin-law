import { FadeUp, StaggerContainer, StaggerItem } from "./Animate";

const TEAM = [
  {
    name: "Mesfin Getachew (LLB)",
    role: "Founder // Main Attorney and Consultant",
    bio: "Mesfin Getachew Molla is a leading commercial/financial services sector and civil case practitioner in Ethiopia.",
    img: "/gallery/Mesfin-Getachew.jpg",
    facebook: "#",
    twitter: "#",
    linkedin: "#",
  },
  {
    name: "Andargachew Dagnew",
    role: "Associate // Main Attorney and Consultant",
    bio: "",
    img: "/gallery/WhatsApp-Image-2025-11-02-at-18.14.02_69d31f97-450x500.jpg",
    facebook: "#",
    twitter: "#",
    linkedin: "#",
  },
  {
    name: "Hana Giduma",
    role: "Liaison Officer",
    bio: "",
    img: "/gallery/WhatsApp-Image-2025-11-02-at-18.15.03_bf3385791-450x500.png",
    facebook: "#",
    twitter: "#",
    linkedin: "#",
  },
];

export default function OurTeam() {
  return (
    <section id="our-team" className="border-t hairline py-20">
      <div className="mx-auto max-w-6xl px-6">

        <FadeUp>
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-600 dark:text-brass-400">
            Our Team
          </p>
          <h2 className="font-display text-3xl leading-snug sm:text-4xl mb-4">
            Meet Our Team
          </h2>
          <p className="max-w-2xl font-body text-sm leading-relaxed text-ink-700 dark:text-ink-100/70 mb-14">
            The role of the lawyer varies greatly across legal jurisdictions, and so it can be treated here in only the most general terms.
          </p>
        </FadeUp>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <StaggerItem key={m.name}>
              <div className="rounded-2xl border hairline overflow-hidden group h-full flex flex-col">
                {/* Photo */}
                <div className="relative aspect-[4/3] overflow-hidden shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.img}
                    alt={m.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
                </div>

                {/* Info */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brass-400/15 text-brass-600 dark:text-brass-400 shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-base">{m.name}</p>
                      <p className="font-body text-xs text-brass-600 dark:text-brass-400 mt-0.5">{m.role}</p>
                    </div>
                  </div>

                  {m.bio && (
                    <p className="font-body text-sm leading-relaxed text-ink-700 dark:text-ink-100/70 border-t hairline pt-4 mb-4">
                      {m.bio}
                    </p>
                  )}

                  {/* Social Icons */}
                  <div className={`flex items-center gap-3 mt-auto ${m.bio ? "" : "border-t hairline pt-4"}`}>
                    {/* Facebook */}
                    <a
                      href={m.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-400/10 text-brass-600 dark:text-brass-400 hover:bg-brass-400 hover:text-ink-900 transition-all duration-200"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                      </svg>
                    </a>
                    {/* Twitter / X */}
                    <a
                      href={m.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-400/10 text-brass-600 dark:text-brass-400 hover:bg-brass-400 hover:text-ink-900 transition-all duration-200"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                    {/* LinkedIn */}
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-400/10 text-brass-600 dark:text-brass-400 hover:bg-brass-400 hover:text-ink-900 transition-all duration-200"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
