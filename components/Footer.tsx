import Image from "next/image";
import { StaggerContainer, StaggerItem } from "./Animate";

const USEFUL_LINKS = [
  { label: "Commercial Code of Ethiopia", href: "#" },
  { label: "Civil Code of Ethiopia", href: "#" },
  { label: "Constitution of Ethiopia", href: "#" },
  { label: "Penal Code of Ethiopia", href: "#" },
  { label: "Family Code of Ethiopia", href: "#" },
  { label: "Civil Procedure Code of Ethiopia", href: "#" },
  { label: "The New Labor Law of Ethiopia", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t hairline bg-ink-900 text-ink-100/60 overflow-hidden">
      <StaggerContainer className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {/* About */}
        <StaggerItem>
          <div className="flex items-center gap-3 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/Mega-footer.png" alt="MG Logo" width={80} height={80} className="h-12 w-auto object-contain" />
            <p className="font-display text-sm text-brass-400">Mesfin Getachew & Associates</p>
          </div>
          <p className="font-body text-xs leading-relaxed">
            Founded by Mesfin Getachew, a leading full-service law office in Ethiopia with over 20 years of experience advising and representing clients on various legal services.
          </p>
          <div className="mt-6 font-body text-xs">
            {/* Phone 1 */}
            <div className="flex items-center gap-3 py-2 border-b border-ink-100/10">
              <svg className="w-4 h-4 text-brass-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+251 911 226 650 / +251 911 600 053</span>
            </div>
            {/* Phone 2 */}
            <div className="flex items-center gap-3 py-2 border-b border-ink-100/10">
              <svg className="w-4 h-4 text-brass-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+251 911 529 550</span>
            </div>
            {/* Email */}
            <div className="flex items-center gap-3 py-2 border-b border-ink-100/10">
              <svg className="w-4 h-4 text-brass-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Mesfingmolla@gmail.com</span>
            </div>
            {/* Address */}
            <a href="https://yandex.com/maps/org/nur_building_lideta_/26696971224/?ll=38.744628%2C9.015733&z=15" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 py-2 border-b border-ink-100/10 hover:text-brass-400 transition-colors">
              <svg className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Liberia Street Nur Building, 5th Floor, Office #06<br />Addis Ababa, Ethiopia</span>
            </a>
            {/* Read more */}
            <div className="py-2 pl-7">
              <a href="#about" className="inline-flex items-center gap-2 font-display text-xs text-brass-400 hover:text-ink-50 transition-colors">
                Read more <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </StaggerItem>

        {/* Links */}
        <StaggerItem>
          <p className="font-display text-sm text-ink-50 mb-4">Quick Links</p>
          <ul className="space-y-2.5">
            {USEFUL_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="font-body text-xs hover:text-brass-400 transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </StaggerItem>

        {/* Nav + Membership */}
        <StaggerItem className="flex gap-10 items-start">
          <div>
            <p className="font-display text-sm text-brass-400 mb-4">Navigation</p>
            <ul className="space-y-2">
              {["Home", "About Us", "Practice Area", "Publications", "Contact"].map((l) => (
                <li key={l}>
                  <a href="#" className="font-body text-xs hover:text-brass-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-8">
            <Image src="/Membership-1.png" alt="Membership" width={180} height={180} className="object-contain opacity-80 hover:opacity-100 transition-opacity" />
          </div>
        </StaggerItem>
      </StaggerContainer>

      <div className="border-t hairline px-6 py-5">
        <p className="mx-auto max-w-6xl font-body text-xs text-center">
          Mesfin Getachew &amp; Associates Law Office © {new Date().getFullYear()} All rights reserved. Terms of use and Privacy Policy
        </p>
      </div>
    </footer>
  );
}
