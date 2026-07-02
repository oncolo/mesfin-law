"use client";

import { useEffect, useState } from "react";

// Curated, stable Unsplash photo IDs — architectural / stone / archive
// textures that read as "law & permanence" without introducing new colors;
// a dark ink + brass overlay is composited on top of each so the two-color
// system holds regardless of the source photo.
// Law-themed Unsplash photos: courtroom, law books/scales, gavel
const PHOTOS = [
  "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1920&q=70",
  "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1920&q=70",
  "https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&w=1920&q=70",
];

export default function RotatingBackground() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % PHOTOS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {PHOTOS.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
          style={{ opacity: active === i ? 1 : 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            className="h-full w-full object-cover contrast-125"
          />
        </div>
      ))}
      {/* Ink + brass duotone overlay keeps the palette to two colors
          no matter which photograph is showing. */}
      <div className="absolute inset-0 bg-ink-900/80 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-ink-900/30" />
      <div className="absolute inset-0 bg-brass-400/10 mix-blend-color" />
    </div>
  );
}
