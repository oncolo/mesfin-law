"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Knowledge base ───────────────────────────────────────────────────────────
const KB: { patterns: RegExp[]; en: string; am: string }[] = [
  {
    patterns: [/hello|hi|hey|selam|ሰላም|ሃሎ/i],
    en: "Hello! 👋 Welcome to Mesfin Getachew & Associates Law Office. How can I help you today?",
    am: "ሰላም! 👋 ወደ ሜስፊን ጌታቸው & Associates የሕግ ጽ/ቤት እንኳን ደህና መጡ። እንዴት ልረዳዎ እችላለሁ?",
  },
  {
    patterns: [/phone|call|number|ስልክ|ቁጥር/i],
    en: "📞 Our phone numbers:\n• +251 911 226 650\n• +251 911 600 053\n• +251 911 529 550",
    am: "📞 የስልካችን ቁጥሮች:\n• +251 911 226 650\n• +251 911 600 053\n• +251 911 529 550",
  },
  {
    patterns: [/email|mail|ኢሜይል|ኢሜል/i],
    en: "📧 You can reach us at: Mesfingmolla@gmail.com",
    am: "📧 ኢሜይላችን: Mesfingmolla@gmail.com",
  },
  {
    patterns: [/address|location|office|where|አድራሻ|ቢሮ|የት/i],
    en: "📍 We are located at:\nLiberia Street, Nur Building, 5th Floor, Office #06\nAddis Ababa, Ethiopia",
    am: "📍 አድራሻችን:\nሊቤሪያ ጎዳና፣ ኑር ቢልዲንግ፣ 5ኛ ፎቅ፣ ቢሮ ቁ.06\nአዲስ አበባ፣ ኢትዮጵያ",
  },
  {
    patterns: [/hour|open|time|working|ሰዓት|የሥራ/i],
    en: "🕐 Office Hours:\nMonday – Saturday: 8:00 AM – 6:00 PM",
    am: "🕐 የሥራ ሰዓት:\nሰኞ – ቅዳሜ: 8:00 ጠ.ዋ – 6:00 ምሽ.",
  },
  {
    patterns: [/founder|establish|found|ምስራቂ|መስራች|ስንት ዓ|founded|2004/i],
    en: "🏛️ Mesfin Getachew & Associates was founded in 2004 by Mesfin Getachew Molla (LLB), a distinguished legal practitioner with extensive experience in Ethiopian law.",
    am: "🏛️ ሜስፊን ጌታቸው & Associates ድርጅት በ2004 ዓ.ም. በሜስፊን ጌታቸው ሞላ (LLB) ተቋቁሟል። ሜስፊን በኢትዮጵያ ሕግ ዘርፍ ልዩ ልምድ ያላቸው ታዋቂ ጠበቃ ናቸው።",
  },
  {
    patterns: [/team|lawyer|attorney|staff|who|ቡድን|ጠበቃ|ሰራተኛ|ማነው/i],
    en: "👥 Our Team:\n• Mesfin Getachew Molla (LLB) — Founder & Main Attorney\n• Andargachew Dagnew — Associate Attorney\n• Hana Giduma — Liaison Officer",
    am: "👥 የቡድናችን አባላት:\n• ሜስፊን ጌታቸው ሞላ (LLB) — መስራች እና ዋና ጠበቃ\n• አንዳርጋቸው ዳኘው — ተባባሪ ጠበቃ\n• ሃና ጊዱማ — ሊዝኦን ኦፊሰር",
  },
  {
    patterns: [/practice|service|area|civil|commercial|labor|patent|trademark|አገልግሎት|ሕግ/i],
    en: "⚖️ Our Practice Areas:\n• Commercial & Corporate Law\n• Civil Litigation\n• Labor Law\n• Patent & Trademark\n• Financial Services Law\n• Family & Personal Law",
    am: "⚖️ የሕግ አገልግሎቶቻችን:\n• የንግድ እና ኮርፖሬት ሕግ\n• ፍ/ቤት ክርክር (Civil)\n• የሠራተኛ ሕግ\n• የፓተንት እና ምልክት ሕግ\n• የፋይናንሻል አገልግሎት ሕግ\n• የቤተሰብ እና ግለሰብ ሕግ",
  },
  {
    patterns: [/consult|free|appointment|schedule|ምክር|ቀጠሮ|ነፃ/i],
    en: "🗓️ We offer a FREE initial consultation! Send us an email or call us to schedule your appointment. We will discuss your case and goals.",
    am: "🗓️ ነፃ የመጀመሪያ ምክክር እናቀርባለን! ቀጠሮ ለያዝ ኢሜይል ይላኩልን ወይም ይደውሉልን። ስለ ጉዳይዎ እና ግቦዎ እናወያያለን።",
  },
  {
    patterns: [/client|customer|prominent|notable|ደንበኛ/i],
    en: "🏢 We serve leading organizations including:\nAddis Biz, Ascom Mining Ethiopia, Alvima Foods, Ease Engineering, Ibex IT, Micropharma, Panafrican Real Estate, Zhongmei Engineering Group, and many more.",
    am: "🏢 የምናገለግላቸው ታዋቂ ተቋማት:\nAddis Biz፣ Ascom Mining Ethiopia፣ Alvima Foods፣ Ease Engineering፣ Ibex IT፣ Micropharma፣ Panafrican Real Estate፣ Zhongmei Engineering Group፣ እና ሌሎችም።",
  },
  {
    patterns: [/about|history|story|about us|ስለ|ታሪክ/i],
    en: "ℹ️ Mesfin Getachew & Associates is a pioneering full-service law office in Ethiopia, founded in 2004. Uniquely positioned as a leader in civil, labor, patent/trademark, and commercial law, we have maintained our position as one of Ethiopia's leading law offices for over 20 years.",
    am: "ℹ️ ሜስፊን ጌታቸው & Associates በ2004 ዓ.ም. ተቋቁሞ፣ በሲቪል፣ የሠራተኛ፣ ፓተንት/ምልክት እና የንግድ ሕግ ዘርፍ ፈሪሃ ሕግ ኢትዮጵያ ውስጥ ቀዳሚ ሆኖ ሠርቷል። ለ20+ ዓመታት ከሀገሪቱ ቀዳሚ የሕግ ጽ/ቤቶች አንዱ ሆኖ ቀጥሏል።",
  },
  {
    patterns: [/thank|thanks|great|perfect|good|አመሰግና|ጥሩ|ደህና/i],
    en: "😊 Thank you! Feel free to ask anything else. We're here to help!",
    am: "😊 አመሰግናለሁ! ሌላ ጥያቄ ካለዎ ይጠይቁ። ለማገዝ ዝግጁ ነን!",
  },
  {
    patterns: [/bye|goodbye|ciao|ሄድ|ደህና ሁን|ሰላም ቃ/i],
    en: "👋 Goodbye! Don't hesitate to contact us anytime. Have a great day!",
    am: "👋 ሰላም! ፈልጉን ያናግሩን። መልካም ቀን!",
  },
];

function getReply(message: string, lang: "en" | "am"): string {
  for (const entry of KB) {
    if (entry.patterns.some((p) => p.test(message))) {
      return lang === "en" ? entry.en : entry.am;
    }
  }
  return lang === "en"
    ? "🤔 I'm not sure about that. For detailed assistance, please contact us:\n📞 +251 911 226 650\n📧 Mesfingmolla@gmail.com"
    : "🤔 ለዚህ ጥያቄ እርግጠኛ አይደለሁም። ለዝርዝር ምላሽ ያናግሩን:\n📞 +251 911 226 650\n📧 Mesfingmolla@gmail.com";
}

// ─── Types ────────────────────────────────────────────────────────────────────
type Msg = { role: "user" | "bot"; text: string };

// ─── Component ────────────────────────────────────────────────────────────────
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "am">("en");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text:
        "Hello! 👋 I'm the virtual assistant for Mesfin Getachew & Associates Law Office.\n\nAsk me about our services, team, location, or contact info!\n\nሰላም! 👋 ስለ ድርጅቱ አገልግሎቶች፣ ቡድን፣ አድራሻ ወይም ስልክ ቁጥር ይጠይቁኝ!",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function send() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: getReply(text, lang) }]);
      setTyping(false);
    }, 600);
  }

  const QUICK: { label: string; query: string }[] = lang === "en"
    ? [
        { label: "📍 Location", query: "Where is the office?" },
        { label: "📞 Phone", query: "What are the phone numbers?" },
        { label: "⚖️ Services", query: "What are your practice areas?" },
        { label: "👥 Team", query: "Who are your lawyers?" },
        { label: "🕐 Hours", query: "What are the working hours?" },
      ]
    : [
        { label: "📍 አድራሻ", query: "አድራሻ ምንድን ነው?" },
        { label: "📞 ስልክ", query: "ስልክ ቁጥሩ ምን ያህል ነው?" },
        { label: "⚖️ አገልግሎቶች", query: "ምን ዓይነት አገልግሎቶች ይሰጣሉ?" },
        { label: "👥 ቡድን", query: "ጠበቆቹ እነማን ናቸው?" },
        { label: "🕐 ሰዓት", query: "የሥራ ሰዓቱ ምን ያህል ነው?" },
      ];

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-[200] flex h-14 w-14 items-center justify-center rounded-full bg-brass-400 text-ink-900 shadow-2xl"
        aria-label="Chat with us"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.12, rotate: 12 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.svg key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }} className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </motion.svg>
          )}
        </AnimatePresence>
        {/* Pulse ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full animate-ping bg-brass-400/40 pointer-events-none" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "circOut" }}
            className="fixed bottom-24 right-4 sm:right-6 z-[199] w-[calc(100vw-2rem)] sm:w-[380px] flex flex-col rounded-2xl border border-brass-400/30 bg-ink-50 dark:bg-ink-950 shadow-2xl overflow-hidden"
            style={{ maxHeight: "min(560px, 80vh)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-ink-900 dark:bg-ink-800">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brass-400 text-ink-900 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-400 border-2 border-ink-900" />
                </div>
                <div>
                  <p className="font-display text-xs text-ink-50 leading-tight">MG Legal Assistant</p>
                  <p className="font-body text-[10px] text-ink-100/50 leading-tight">Online • Mesfin Getachew & Associates</p>
                </div>
              </div>
              {/* Language toggle */}
              <div className="flex rounded-lg overflow-hidden border border-ink-100/20 text-[10px] font-body">
                <button onClick={() => setLang("en")} className={`px-2.5 py-1 transition-colors ${lang === "en" ? "bg-brass-400 text-ink-900 font-medium" : "text-ink-100/60 hover:text-ink-100"}`}>EN</button>
                <button onClick={() => setLang("am")} className={`px-2.5 py-1 transition-colors ${lang === "am" ? "bg-brass-400 text-ink-900 font-medium" : "text-ink-100/60 hover:text-ink-100"}`}>አማ</button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth" style={{ minHeight: 0 }}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.role === "bot" && (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brass-400 text-ink-900 shrink-0 mr-2 mt-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                      </svg>
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 font-body text-xs leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-brass-400 text-ink-900 rounded-br-sm"
                        : "bg-ink-900/8 dark:bg-ink-100/8 text-ink-900 dark:text-ink-100 rounded-bl-sm border border-ink-900/10 dark:border-ink-100/10"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brass-400 text-ink-900 shrink-0 mr-2 mt-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                  </div>
                  <div className="bg-ink-900/8 dark:bg-ink-100/8 border border-ink-900/10 dark:border-ink-100/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="block h-1.5 w-1.5 rounded-full bg-brass-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick replies */}
            <div className="flex gap-2 px-4 py-2 overflow-x-auto scrollbar-hide border-t border-ink-900/10 dark:border-ink-100/10">
              {QUICK.map((q) => (
                <button
                  key={q.label}
                  onClick={() => {
                    setInput(q.query);
                    setMessages((prev) => [...prev, { role: "user", text: q.query }]);
                    setTyping(true);
                    setTimeout(() => {
                      setMessages((prev) => [...prev, { role: "bot", text: getReply(q.query, lang) }]);
                      setTyping(false);
                    }, 600);
                  }}
                  className="shrink-0 rounded-full border border-brass-400/40 px-3 py-1.5 font-body text-[10px] text-brass-600 dark:text-brass-400 hover:bg-brass-400/10 transition-colors whitespace-nowrap"
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-3 border-t border-ink-900/10 dark:border-ink-100/10">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder={lang === "en" ? "Type your message…" : "መልእክትዎን ይፃፉ…"}
                className="flex-1 rounded-xl border border-ink-900/15 dark:border-ink-100/15 bg-transparent px-4 py-2 font-body text-xs text-ink-900 dark:text-ink-100 placeholder-ink-700/40 dark:placeholder-ink-100/30 outline-none focus:border-brass-400 transition-colors"
              />
              <button
                onClick={send}
                disabled={!input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brass-400 text-ink-900 hover:bg-brass-500 transition-colors disabled:opacity-40"
                aria-label="Send"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
