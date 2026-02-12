'use client';

import React from 'react';
import styles from '@/styles/main.module.css';
import animStyles from '@/styles/animations.module.css';
import clsx from 'clsx';
import { SOCIAL_LINKS } from '@/lib/constants';

const Hero = () => {
  return (
    <section id="hero" className={clsx(styles.hero, animStyles.sectionReveal, animStyles.sectionRevealActive)}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroContent}>
          <h1 className={animStyles.fadeIn}>
            Hola, soy <span className="highlight">Anderson Tyson</span>
          </h1>
          <p className={clsx(styles.subtitle, animStyles.fadeIn)}>
            Desarrollador Full Stack & Apasionado por la Tecnología
          </p>
          <p className={clsx(styles.description, animStyles.fadeIn)}>
            Transformo ideas en experiencias digitales excepcionales con un enfoque en rendimiento y diseño moderno.
          </p>
          <div className={clsx(styles.heroBtns, animStyles.fadeIn)}>
            <a href="#projects" className="btn btn-primary">Ver Proyectos</a>
            <a href="/cv/Anderson_Tyson_CV.pdf" className="btn btn-secondary" download>
              <i className="fas fa-download"></i> Descargar CV
            </a>
          </div>
          <div className={clsx(styles.socialLinks, animStyles.fadeIn)}>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
        <div className={clsx(styles.heroImageContainer, animStyles.fadeIn)}>
          <img 
            src="https://avatars.githubusercontent.com/u/61255070?v=4" 
            alt="Anderson Tyson" 
            className={styles.heroImage} 
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
