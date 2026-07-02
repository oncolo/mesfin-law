"use client";

const CLIENTS = [
  { name: "Addis Biz", logo: "/Prominent Clients/AddisBiz-Logo-2018.png" },
  { name: "Africa Freight Owners Association", logo: "/Prominent Clients/Africa Freight Owners Association.png" },
  { name: "Alvima Foods Complex plc", logo: "/Prominent Clients/alvima_foods_complex_plc.jpg" },
  { name: "Ascom Mining Ethiopia plc", logo: "/Prominent Clients/ascnom.svg" },
  { name: "Ease Engineering plc", logo: "/Prominent Clients/Ease Engineering plc.webp" },
  { name: "Frankun Et Automotive Engineering plc", logo: "/Prominent Clients/FKlogo100x100.jpg" },
  { name: "Ibex Information Technology", logo: "/Prominent Clients/Ibex Information Technology.png" },
  { name: "Yes Brands Food and Beverage plc", logo: "/Prominent Clients/LOGO-1024x512.jpg" },
  { name: "Micropharma Pharmaceutical plc", logo: "/Prominent Clients/Micropharama Pharmaceutical plc.png" },
  { name: "Panafrican Real Estate plc", logo: "/Prominent Clients/Panafrican Real Estate plc.png" },
  { name: "Wubcon Construction plc", logo: "/Prominent Clients/pict0-5407.jpg" },
  { name: "TgT Enterprise", logo: "/Prominent Clients/R.png" },
  { name: "Yerga Trading plc", logo: "/Prominent Clients/Yerga Trading plc.png" },
  { name: "Zhongmei Engineering Group Co. Ltd.", logo: "/Prominent Clients/Zhongmei Engineering Group Co. ltd..webp" },
];

const ticker = [...CLIENTS, ...CLIENTS];

export default function ProminentClients() {
  return (
    <section id="prominent-clients" className="border-t hairline py-20">
      <div className="mx-auto max-w-6xl px-6 mb-10">
        <p className="mb-2 font-body text-xs text-ink-700/50 dark:text-ink-100/40">
          Home &rsaquo; About Us &rsaquo; Prominent Clients
        </p>
        <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-600">
          Prominent Clients
        </p>
        <h2 className="font-display text-3xl leading-snug sm:text-4xl mb-4">
          Trusted by Leading Organizations
        </h2>
        <p className="max-w-2xl font-body text-sm leading-relaxed text-ink-700 dark:text-ink-100/80 mb-10">
          From the very beginning we have had a varied and prestigious client base across multiple sectors in Ethiopia and beyond.
        </p>
      </div>

      {/* Scrolling logo ticker */}
      <div className="overflow-hidden border-y border-ink-900/10 bg-white py-6">
        <div className="flex w-max animate-scroll-left gap-16 items-center">
          {ticker.map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-2 w-32 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.logo}
                alt={c.name}
                className="h-12 w-auto max-w-[120px] object-contain transition-all duration-300"
              />
              <p className="font-body text-xs text-ink-700/60 dark:text-ink-100/60 text-center leading-tight">{c.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
