"use client";
import Image from "next/image";
import RotatingBackground from "./RotatingBackground";
import { motion, type Variants } from "framer-motion";
import { FadeLeft, FadeRight } from "./Animate";

const wordAnim: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function Hero() {
  return (
    <>
      {/* Welcome */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-20 sm:pt-24">
        <RotatingBackground />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4 font-body text-xs sm:text-sm uppercase tracking-[0.3em] text-brass-400"
          >
            Welcome
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } } }}
            className="font-display text-3xl sm:text-5xl md:text-6xl leading-[1.25] text-ink-50 max-w-3xl"
          >
            <motion.span variants={wordAnim} className="inline-block mr-[0.25em]">Mesfin</motion.span>
            <motion.span variants={wordAnim} className="inline-block mr-[0.25em]">Getachew</motion.span>
            <br className="hidden sm:block" />
            <motion.span variants={wordAnim} className="inline-block text-brass-400 mr-[0.25em]">&amp;</motion.span>
            <motion.span variants={wordAnim} className="inline-block text-brass-400 mr-[0.25em]">Associates</motion.span>
            <motion.span variants={wordAnim} className="inline-block mr-[0.25em]">Law</motion.span>
            <motion.span variants={wordAnim} className="inline-block">Office</motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 max-w-2xl font-body text-base leading-relaxed text-ink-100/80"
          >
            An Ethiopian Law Office providing various legal services to Corporate and Private Clients in Addis Ababa and all over Ethiopia.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-ink-100/65"
          >
            Formed in 2004 by Mesfin Getachew Molla, a distinguished legal practitioner. Uniquely positioned as a pioneering civil, labor, patent/Trade Mark and commercial legal practice, we have maintained our position as one of the leading Law Offices in the Federal Democratic Republic of Ethiopia.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <a href="#practice" className="rounded-full border border-ink-50/30 px-7 py-3 font-body text-sm text-ink-50 transition-colors hover:border-brass-400 hover:text-brass-400 text-center">
              Our Practice Areas
            </a>
            <a href="#contact" className="rounded-full bg-brass-400 px-7 py-3 font-body text-sm font-medium text-ink-900 transition-transform hover:scale-[1.03] text-center">
              Contact
            </a>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <div className="h-10 w-px animate-pulse bg-gradient-to-b from-brass-400 to-transparent" />
        </div>
      </section>

      {/* Goals & Achievements */}
      <section className="border-t hairline py-20">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 md:items-center">
          <FadeLeft>
            <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-600 dark:text-brass-400">Our Goals &amp; Achievements</p>
            <h2 className="font-display text-3xl leading-snug sm:text-4xl">
              Our Goals &amp; Achievements on Lawyers Practice
            </h2>
            <p className="mt-6 font-body text-sm leading-relaxed text-ink-700 dark:text-ink-100/70">
              Working as a lawyer involves the practical application of abstract legal theories and knowledge to solve specific individualized problems, or to advance the interests of those who retain counsel.
            </p>
            <a href="#about" className="mt-8 inline-block rounded-full border border-brass-400 px-6 py-2.5 font-body text-sm text-brass-600 dark:text-brass-400 hover:bg-brass-400 hover:text-ink-900 transition-colors">
              More About Us
            </a>
          </FadeLeft>
          <FadeRight>
            <div className="flex items-center justify-center">
              <Image
                src="/Membership-1.png"
                alt="Membership"
                width={500}
                height={400}
                className="object-contain w-full max-w-md"
              />
            </div>
          </FadeRight>
        </div>
      </section>
    </>
  );
}
