'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'theme-preference';

type Theme = 'light' | 'dark';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);
  const [animateKey, setAnimateKey] = useState(0);

  useEffect(() => {
    const storedTheme = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme ?? (systemPrefersDark ? 'dark' : 'light');

    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
    document.documentElement.style.colorScheme = initialTheme;
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    setTheme(nextTheme);
    setAnimateKey((prev) => prev + 1);
    localStorage.setItem(STORAGE_KEY, nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.documentElement.style.colorScheme = nextTheme;
  };

  return (
    <div className="relative inline-flex items-center justify-center overflow-visible">
      <div
        key={animateKey}
        className="pointer-events-none absolute -bottom-14 -left-14 h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(251,191,36,0.18),_rgba(249,115,22,0.08)_35%,_transparent_75%)] blur-2xl animate-[pulse_0.9s_ease-out] dark:bg-[radial-gradient(circle,_rgba(251,191,36,0.16),_rgba(251,146,60,0.08)_32%,_transparent_72%)]"
      />

      <div
        key={`screen-${animateKey}`}
        className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-[32%] bg-gradient-to-br from-amber-200/25 via-orange-300/10 to-transparent opacity-0 animate-[themeSweep_0.9s_ease-out] dark:from-orange-200/20 dark:via-amber-300/10"
      />

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/80 text-lg shadow-[0_8px_22px_rgba(15,23,42,0.08)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_14px_28px_rgba(15,23,42,0.12)] dark:border-stone-700 dark:bg-stone-900/80 dark:text-amber-50 dark:hover:border-amber-300"
      >
        <span className="relative z-10 transition-all duration-500 ease-out group-hover:scale-110 dark:rotate-180">
          {mounted && theme === 'dark' ? '☀️' : '🌙'}
        </span>
      </button>
    </div>
  );
}
