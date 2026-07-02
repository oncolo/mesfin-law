"use client";
import { useState } from "react";
import { FadeUp } from "./Animate";
import { motion, AnimatePresence } from "framer-motion";

const REVIEWS = [
  { quote: "Besides legal advice, people might need the support of reassurance that they can trust you with their fears.", initials: "AF", role: "CEO Manager" },
  { quote: "When a client comes with a desperate need of a solution, you don't have time for doubts, you just act.", initials: "AR", role: "Business Coach" },
  { quote: "The system works when a professional attorney takes everything under their control. It worked with you.", initials: "SS", role: "Director" },
];

export default function ClientReviews() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % REVIEWS.length);
  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section
      id="reviews"
      className="relative border-t hairline py-20 text-ink-50 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(198,161,91,0.12) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 20%, rgba(198,161,91,0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 80%, rgba(15,21,32,0.6) 0%, transparent 60%),
          linear-gradient(135deg, #1a1208 0%, #0d1117 40%, #1a1510 70%, #0a0d14 100%)
        `,
      }}
    >
      {/* Scales of Justice watermark - Animated */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <motion.svg 
          animate={{ scale: [1, 1.05, 1], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          viewBox="0 0 200 200" className="w-[480px] h-[480px]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <text x="100" y="140" textAnchor="middle" fontSize="160" fontFamily="serif">⚖</text>
        </motion.svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <FadeUp>
          <p className="mb-10 font-body text-sm uppercase tracking-[0.3em] text-brass-400">Client Reviews</p>
        </FadeUp>

        {/* Custom Slider */}
        <div className="relative mx-auto max-w-3xl">
          <div className="relative h-64 overflow-hidden perspective-[1000px]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100, rotateY: -15, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, rotateY: 15, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="absolute inset-0 w-full"
              >
                <div className="mx-auto max-w-2xl rounded-2xl border border-brass-400/25 bg-white/[0.03] backdrop-blur-sm p-8 sm:p-12 text-center shadow-xl h-full flex flex-col justify-center">
                  <p className="font-body text-base sm:text-lg leading-relaxed text-ink-100/90 italic">
                    &ldquo;{REVIEWS[index].quote}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center justify-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-400/20 font-display text-sm text-brass-400">
                      {REVIEWS[index].initials}
                    </div>
                    <p className="font-body text-sm text-ink-100/60">{REVIEWS[index].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button onClick={prev} className="p-2 text-brass-400 hover:text-ink-50 transition-colors" aria-label="Previous">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${index === idx ? "w-6 bg-brass-400" : "w-2 bg-brass-400/30"}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 text-brass-400 hover:text-ink-50 transition-colors" aria-label="Next">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
