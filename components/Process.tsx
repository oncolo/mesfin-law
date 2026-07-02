"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FadeUp } from "./Animate";

const STEPS = [
  {
    n: "1",
    title: "Initial Consultation",
    desc: "We listen to your case in detail and outline the direction for a solution, guided by Ethiopian law and Federal Court procedures.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    n: "2",
    title: "Legal Assessment",
    desc: "Relevant documents are reviewed under Ethiopian civil and commercial law to identify the strengths and weaknesses of your case.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    n: "3",
    title: "Strategy",
    desc: "We prepare a negotiation or litigation strategy in full compliance with Ethiopian Federal Court procedures and applicable codes.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    n: "4",
    title: "Representation",
    desc: "We represent you before Ethiopian Federal and Regional courts and tribunals, closely through to the final decision.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <section id="process" className="border-t hairline py-20 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp>
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-600 dark:text-brass-400 text-center">
            Our Process
          </p>
          <h2 className="mb-16 mx-auto max-w-2xl text-center font-display text-3xl leading-snug sm:text-4xl">
            From first contact to resolution — four clear steps
          </h2>
        </FadeUp>

        <div className="relative mx-auto max-w-4xl" ref={ref}>
          {/* Timeline Center Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-ink-900/10 dark:bg-ink-100/10 sm:-translate-x-1/2" />
          <motion.div 
            style={{ scaleY, transformOrigin: "top" }} 
            className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-brass-400 sm:-translate-x-1/2 z-10 hidden sm:block" 
          />

          <div className="flex flex-col gap-12 sm:gap-24 relative z-20">
            {STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={step.n}
                  initial={{ opacity: 0, y: 50, x: isEven ? -20 : 20 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`flex flex-col sm:flex-row items-center gap-8 sm:gap-0 ${isEven ? "sm:flex-row-reverse" : ""}`}
                >
                  {/* Empty space for alternating side */}
                  <div className="hidden sm:block w-1/2" />
                  
                  {/* Center Dot */}
                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 w-8 h-8 rounded-full bg-ink-50 dark:bg-ink-950 border-4 border-brass-400 z-20 shadow-[0_0_15px_rgba(198,161,91,0.5)]" />

                  {/* Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? "sm:pr-12 text-left sm:text-right" : "sm:pl-12 text-left"}`}>
                    <div className="rounded-2xl border hairline p-8 bg-white/50 dark:bg-ink-900/50 backdrop-blur-sm hover:border-brass-400/40 transition-colors group">
                      <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-brass-400/30 text-brass-600 dark:text-brass-400 group-hover:bg-brass-400/10 transition-colors ${isEven ? "sm:ml-auto" : ""}`}>
                        {step.icon}
                      </div>
                      <h3 className="font-display text-xl mb-3 flex items-center gap-3 justify-start sm:justify-normal">
                        <span className="text-brass-400 text-sm opacity-50">0{step.n}</span>
                        {step.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-ink-700 dark:text-ink-100/70">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
