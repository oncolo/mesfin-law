import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mesfin Getachew & Associates Law Office | Addis Ababa, Ethiopia",
    template: "%s | Mesfin Getachew & Associates Law Office",
  },
  description:
    "Mesfin Getachew & Associates Law Office — Ethiopia's leading full-service law firm based in Addis Ababa. Expert legal services in civil, commercial, labour, intellectual property, and family law. Over 20 years of experience. Call +251 911 226 650.",
  keywords: [
    "law office Ethiopia",
    "lawyer Addis Ababa",
    "Mesfin Getachew",
    "Ethiopian law firm",
    "civil law Ethiopia",
    "commercial law Ethiopia",
    "labor law Ethiopia",
    "intellectual property Ethiopia",
    "legal services Addis Ababa",
    "attorney Ethiopia",
    "ጠበቃ አዲስ አበባ",
    "የህግ ቢሮ",
    "Mega Law Office",
  ],
  authors: [{ name: "Mesfin Getachew & Associates Law Office" }],
  creator: "Mesfin Getachew & Associates Law Office",
  publisher: "Mesfin Getachew & Associates Law Office",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_ET",
    url: "https://www.megalawoffice.com",
    siteName: "Mesfin Getachew & Associates Law Office",
    title: "Mesfin Getachew & Associates Law Office | Addis Ababa, Ethiopia",
    description:
      "Ethiopia's leading full-service law firm. Expert legal services in civil, commercial, labour, and intellectual property law. Over 20 years experience.",
    images: [
      {
        url: "/logo/MGlogo.png",
        width: 400,
        height: 400,
        alt: "Mesfin Getachew & Associates Law Office Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mesfin Getachew & Associates Law Office",
    description:
      "Ethiopia's leading full-service law firm based in Addis Ababa. Over 20 years of legal expertise.",
    images: ["/logo/MGlogo.png"],
  },
  alternates: {
    canonical: "https://www.megalawoffice.com",
  },
  category: "Legal Services",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#c6a15b",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('mesfin-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

// JSON-LD Structured Data for Google
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Mesfin Getachew & Associates Law Office",
  alternateName: "Mega Law Office",
  url: "https://www.megalawoffice.com",
  logo: "https://www.megalawoffice.com/logo/MGlogo.png",
  description:
    "A leading full-service law office in Ethiopia with over 20 years of experience advising and representing clients on civil, commercial, labour, and intellectual property law.",
  foundingDate: "2004",
  founder: {
    "@type": "Person",
    name: "Mesfin Getachew Molla",
    jobTitle: "Founder & Main Attorney",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Liberia Street Nur Building, 5th Floor, Office #06",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  telephone: ["+251911226650", "+251911600053", "+251911529550"],
  email: ["Mesfingmolla@gmail.com", "Mesfing@megalawoffice.com"],
  openingHours: "Mo-Sa 08:00-18:00",
  areaServed: {
    "@type": "Country",
    name: "Ethiopia",
  },
  serviceType: [
    "Civil Law",
    "Commercial Law",
    "Labour Law",
    "Intellectual Property Law",
    "Family Law",
    "Patent Law",
    "Trade Mark Law",
  ],
  priceRange: "$$",
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <meta name="geo.region" content="ET-AA" />
        <meta name="geo.placename" content="Addis Ababa" />
        <meta name="geo.position" content="9.005401;38.763611" />
        <meta name="ICBM" content="9.005401, 38.763611" />
      </head>
      <body>{children}</body>
    </html>
  );
}
