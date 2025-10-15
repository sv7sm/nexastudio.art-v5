'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  autoToggle: boolean;
  setAutoToggle: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    return { theme: 'light' as const, toggleTheme: () => {}, autoToggle: false, setAutoToggle: () => {} };
  }
  return context;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);
  const [autoToggle, setAutoToggle] = useState(false);

  useEffect(() => {
    // Get initial theme from localStorage
    const savedTheme = localStorage.getItem('theme') as Theme || 'light';
    const savedAutoToggle = localStorage.getItem('autoToggle') === 'true';
    setTheme(savedTheme);
    setAutoToggle(savedAutoToggle);
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!autoToggle) return;

    const interval = setInterval(() => {
      const newTheme = theme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
    }, 10000); // تغيير كل 10 ثوانٍ

    return () => clearInterval(interval);
  }, [theme, autoToggle]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleSetAutoToggle = (enabled: boolean) => {
    setAutoToggle(enabled);
    localStorage.setItem('autoToggle', enabled.toString());
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, autoToggle, setAutoToggle: handleSetAutoToggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
