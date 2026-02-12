'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import ThemeToggle from '@/components/ui/ThemeToggle';
import styles from '@/styles/layout.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Close menu when clicking a link
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <nav className={clsx('container', styles.nav)}>
        <Link href="/" className={styles.logo}>
          AT<span>.</span>
        </Link>
        
        <ul className={clsx(styles.navLinks, isMenuOpen && styles.navLinksActive)}>
          <li><a href="#about" onClick={closeMenu}>Sobre Mí</a></li>
          <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
          <li><a href="#projects" onClick={closeMenu}>Proyectos</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contacto</a></li>
        </ul>

        <div className={styles.navActions}>
          <ThemeToggle />
          <a href="/cv/Anderson_Tyson_CV.pdf" className="btn btn-outline" download>
            CV
          </a>
        </div>

        <div className={styles.menuToggle} onClick={toggleMenu}>
          <i className={clsx('fas', isMenuOpen ? 'fa-times' : 'fa-bars')}></i>
        </div>
      </nav>
    </header>
  );
};

export default Header;
