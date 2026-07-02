"use client";
import { useState } from "react";
import { FadeUp } from "./Animate";
import { motion, AnimatePresence } from "framer-motion";

const GALLERY_ITEMS = [
  {
    src: "/gallery1/Information-Technolgy-Training-01.jpg",
    title: "Information Technology Training 1",
    caption: "",
  },
  {
    src: "/gallery1/Information-Technolgy-Training-02.jpg",
    title: "Information Technology Training 2",
    caption: "",
  },
  {
    src: "/gallery1/Information-Technolgy-Training-03.jpg",
    title: "Information Technology Training 3",
    caption: "",
  },
  {
    src: "/gallery1/Information-Technolgy-Training-04.jpg",
    title: "Information Technology Training 4",
    caption: "",
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % GALLERY_ITEMS.length);
  const prev = () => setIndex((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);

  return (
    <section id="gallery" className="border-t hairline py-20 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">

        {/* Breadcrumb */}
        <FadeUp>
          <p className="mb-2 font-body text-xs text-ink-700/50 dark:text-ink-100/40">
            Home &rsaquo; About Us &rsaquo; Gallery
          </p>

          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-brass-600 dark:text-brass-400">
            Gallery
          </p>
          <h2 className="font-display text-3xl leading-snug sm:text-4xl mb-14">
            Events &amp; Activities
          </h2>
        </FadeUp>

        {/* Carousel */}
        <div className="relative mx-auto max-w-4xl">
          <div className="relative aspect-video sm:aspect-[21/9] overflow-hidden rounded-2xl border hairline group">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -50 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="absolute inset-0 w-full h-full cursor-pointer"
                onClick={() => setSelectedImage(GALLERY_ITEMS[index].src)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={GALLERY_ITEMS[index].src}
                  alt={GALLERY_ITEMS[index].title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 text-white">
                  <p className="font-display text-lg sm:text-2xl">{GALLERY_ITEMS[index].title}</p>
                </div>
                {/* Overlay icon */}
                <div className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-brass-400/20 backdrop-blur-sm border border-brass-400/30">
                  <svg className="w-5 h-5 text-brass-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav Arrows inside image on hover */}
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brass-400" aria-label="Previous image">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brass-400" aria-label="Next image">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {GALLERY_ITEMS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${index === idx ? "w-4 bg-brass-600 dark:bg-brass-400" : "w-1.5 bg-ink-900/20 dark:bg-ink-100/20"}`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/95 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 sm:top-8 sm:right-8 text-white bg-black/50 hover:bg-brass-400 rounded-full p-2 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={selectedImage} 
            alt="Enlarged gallery view" 
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </section>
  );
}
