'use client';

import React from 'react';
import styles from '@/styles/main.module.css';
import animStyles from '@/styles/animations.module.css';
import clsx from 'clsx';
import { useReveal } from '@/hooks/useReveal';

const About = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section 
      id="about" 
      ref={ref}
      className={clsx(
        styles.about, 
        animStyles.sectionReveal, 
        isVisible && animStyles.sectionRevealActive
      )}
    >
      <div className="container">
        <h2 className="section-title">Sobre Mí</h2>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <p>Soy un desarrollador comprometido con la excelencia técnica y la innovación. Con experiencia en diversas tecnologías, me especializo en crear soluciones robustas y escalables que resuelven problemas del mundo real.</p>
            <p>Mi enfoque combina una sólida base en ingeniería de software con una sensibilidad estética para el diseño de interfaces de usuario.</p>
          </div>
          <div className={styles.aboutInfo}>
            <ul>
              <li><strong>Ubicación:</strong> Santo Domingo, Rep. Dom.</li>
              <li><strong>Email:</strong> anderson@ejemplo.com</li>
              <li><strong>Disponibilidad:</strong> Freelance / Tiempo Completo</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
