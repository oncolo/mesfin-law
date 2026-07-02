"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("mesfin-theme", next ? "dark" : "light");
    } catch (e) {}
  }

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "ወደ ብርሃን ገጽታ ቀይር" : "ወደ ጨለማ ገጽታ ቀይር"}
      className="group relative flex h-9 w-16 items-center rounded-full border border-ink-900/20 dark:border-brass-50/25 bg-ink-900/5 dark:bg-brass-50/5 transition-colors"
    >
      <span
        className={`absolute top-1 h-7 w-7 rounded-full bg-brass-400 transition-transform duration-300 ${
          isDark ? "translate-x-8" : "translate-x-1"
        }`}
      />
      <span className="sr-only">ገጽታ ቀይር</span>
    </button>
  );
}
