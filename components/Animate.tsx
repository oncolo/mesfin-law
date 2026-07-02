"use client";
import { motion, useInView, type Transition } from "framer-motion";
import { useRef } from "react";

const ease1: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
const ease2: [number, number, number, number] = [0.34, 1.56, 0.64, 1];
const t1 = (delay = 0, dur = 0.7): Transition => ({ duration: dur, delay, ease: ease1 });
const t2 = (delay = 0, dur = 0.5): Transition => ({ duration: dur, delay, ease: ease2 });


// Fade up — general sections
export function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={t1(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Fade in from left
export function FadeLeft({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={t1(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Fade in from right
export function FadeRight({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={t1(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Scale up — cards
export function ScaleUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={t2(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger container
export function StaggerContainer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Stagger child
export function StaggerItem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease1 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Counter number animation
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={t2(delay, 0.6)}
      className="font-display text-3xl text-brass-600"
    >
      {value}
    </motion.p>
  );
}

// Text Word Reveal
export function WordReveal({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const words = text.split(" ");
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: delay } } }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease1 } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
