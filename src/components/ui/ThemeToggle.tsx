'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import styles from '@/styles/main.module.css';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <button className={styles.themeTogglePlaceholder} style={{ width: '40px', height: '40px', border: 'none', background: 'none' }} />;
  }

  return (
    <button
      id="theme-toggle"
      aria-label="Cambiar tema"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'inherit' }}
    >
      <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
    </button>
  );
};

export default ThemeToggle;
