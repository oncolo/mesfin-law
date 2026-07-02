# መስፍን | ጠበቃ — Next.js Website

## እንዴት ማስኬድ እንደሚቻል

```bash
npm install
npm run dev
```

ከዚያ http://localhost:3000 ይክፈቱ።

## ለምርት (production) ማዘጋጀት

```bash
npm run build
npm start
```

## የዲዛይን ስርዓት (Design tokens)

- **ቀለሞች (ሁለት ብቻ):** `ink` (#111013 — ጥቁር/ቀለም) እና `brass` (#c6a15b — የወርቅ አክሰንት)። ነጭ/ጥቁር ገላጭ ካንቫስ ብቻ ሆነው በ light/dark mode መካከል ይገለበጣሉ፤ የተለየ ሶስተኛ ቀለም አልገባም።
- **ፎንት:** Noto Serif Ethiopic (headlines) + Noto Sans Ethiopic / Inter (body).
- **Dark mode:** በ `class` ስትራቴጂ (Tailwind `darkMode: "class"`)፣ በ `localStorage` ውስጥ ይቀመጣል፣ በላይኛው ቀኝ ያለው toggle ይቀይረዋል።
- **ተለዋዋጭ ጀርባ (rotating background):** በ Hero ክፍል ውስጥ ያለው `RotatingBackground.tsx` በየ 6 ሰከንድ በ3 ምስሎች መካከል ለስላሳ crossfade ያደርጋል፤ ከቀለም ስርዓቱ ውጪ እንዳይወጣ duotone overlay ተጨምሮበታል።

## ማስተካከያዎች

- ስልክ/ኢሜይል/አድራሻ በ `components/Contact.tsx` ውስጥ ይቀይሩ።
- የጀርባ ምስሎችን በ `components/RotatingBackground.tsx` ውስጥ ባለው `PHOTOS` array ውስጥ ይቀይሩ (የራስዎን ምስሎች ወደ `public/` በማስገባትም መጠቀም ይችላሉ)።
- የመገናኛ ቅጹ (contact form) አሁን ላይ UI ብቻ ነው — ወደ backend/email service (ለምሳሌ Resend, Formspree) ማገናኘት ያስፈልጋል።
