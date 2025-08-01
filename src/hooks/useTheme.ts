'use client';
import { useEffect, useState } from 'react';
export const useTheme = () => {
  const [dark, setDark] = useState(localStorage.getItem('cc_theme') === 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('cc_theme', dark ? 'dark' : 'light');
  }, [dark]);
  return { dark, toggle: () => setDark(!dark) };
};
