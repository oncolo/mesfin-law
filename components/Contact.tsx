import { FadeUp, FadeLeft, FadeRight, StaggerContainer, StaggerItem } from "./Animate";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t hairline bg-[#0f1520] py-20 text-ink-50">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-brass-400/20" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-brass-400/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-400">Contact</p>
          <h2 className="font-display text-3xl leading-snug sm:text-4xl mb-4">Get In Touch</h2>
          <p className="max-w-xl font-body text-sm leading-relaxed text-ink-100/70 mb-14">
            Send us an email with a few words about what you are looking to achieve and we can schedule a FREE initial consultation to discuss your problems and goals.
          </p>
        </FadeUp>

        <div className="grid gap-8 md:gap-12 md:grid-cols-2">

          {/* Form */}
          <FadeLeft>
            <form className="space-y-5 rounded-2xl border border-brass-400/20 bg-ink-50/5 p-8 backdrop-blur-sm h-full">
              <div>
                <label className="mb-1.5 block font-body text-xs text-ink-100/60">Name</label>
                <input type="text" placeholder="Your full name"
                  className="w-full rounded-lg border border-brass-50/20 bg-transparent px-4 py-2.5 font-body text-sm text-ink-50 outline-none focus:border-brass-400" />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-xs text-ink-100/60">E-mail</label>
                <input type="email" placeholder="your@email.com"
                  className="w-full rounded-lg border border-brass-50/20 bg-transparent px-4 py-2.5 font-body text-sm text-ink-50 outline-none focus:border-brass-400" />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-xs text-ink-100/60">Message</label>
                <textarea rows={5} placeholder="Tell us about your case..."
                  className="w-full resize-none rounded-lg border border-brass-50/20 bg-transparent px-4 py-2.5 font-body text-sm text-ink-50 outline-none focus:border-brass-400" />
              </div>
              <p className="font-body text-xs text-ink-100/40 leading-relaxed">
                I agree that my submitted data is being collected and stored. For further details on handling user data, see our Privacy Policy.
              </p>
              <button type="button"
                className="w-full rounded-lg bg-brass-400 py-3 font-body text-sm font-medium text-ink-900 transition-transform hover:scale-[1.01]">
                Send Message
              </button>
            </form>
          </FadeLeft>

          {/* Info */}
          <StaggerContainer className="flex flex-col gap-6">
            {/* Address */}
            <StaggerItem>
              <div className="rounded-2xl border border-brass-400/20 p-6 flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass-400/15 text-brass-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm text-brass-400 mb-1">Our Office Address</p>
                  <a href="https://yandex.com/maps/org/nur_building_lideta_/26696971224/?ll=38.744628%2C9.015733&z=15" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-ink-100/75 leading-relaxed hover:text-brass-400 transition-colors block">
                    Liberia Street Nur Building, 5th Floor, Office #06<br />Addis Ababa, Ethiopia
                  </a>
                </div>
              </div>
            </StaggerItem>

            {/* Phone */}
            <StaggerItem>
              <div className="rounded-2xl border border-brass-400/20 p-6 flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass-400/15 text-brass-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm text-brass-400 mb-1">Our Phone Numbers</p>
                  <p className="font-body text-sm text-ink-100/75 leading-relaxed">
                    +251 911 226 650 / +251 911 600 053<br />
                    +251 911 529 550
                  </p>
                </div>
              </div>
            </StaggerItem>

            {/* Email */}
            <StaggerItem>
              <div className="rounded-2xl border border-brass-400/20 p-6 flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass-400/15 text-brass-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm text-brass-400 mb-1">Email Us</p>
                  <p className="font-body text-sm text-ink-100/75 leading-relaxed">
                    Mesfingmolla@gmail.com
                  </p>
                </div>
              </div>
            </StaggerItem>

            {/* Hours */}
            <StaggerItem>
              <div className="rounded-2xl border border-brass-400/20 p-6 flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass-400/15 text-brass-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm text-brass-400 mb-1">Our Open Hours</p>
                  <p className="font-body text-sm text-ink-100/75">
                    Monday – Saturday: 8:00 – 18:00
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

        </div>
      </div>
    </section>
  );
}
