'use client';

import React from 'react';
import styles from '@/styles/main.module.css';
import animStyles from '@/styles/animations.module.css';
import clsx from 'clsx';
import { useReveal } from '@/hooks/useReveal';

interface SkillItemProps {
  name: string;
  level: string;
  animate: boolean;
}

const SkillItem: React.FC<SkillItemProps> = ({ name, level, animate }) => {
  return (
    <div className={styles.skillItem}>
      <span>{name}</span>
      <div className={styles.progressBar}>
        <div 
          className={styles.progress} 
          style={{ width: animate ? level : '0%' }}
        ></div>
      </div>
    </div>
  );
};

const Skills = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section 
      id="skills" 
      ref={ref}
      className={clsx(
        styles.skills, 
        animStyles.sectionReveal, 
        isVisible && animStyles.sectionRevealActive
      )}
    >
      <div className="container">
        <h2 className="section-title">Habilidades Técnicas</h2>
        <div className={styles.skillsGrid}>
          <div className={styles.skillCategory}>
            <h3><i className="fas fa-code"></i> Frontend</h3>
            <div className={styles.skillList}>
              <SkillItem name="HTML5 / CSS3" level="90%" animate={isVisible} />
              <SkillItem name="JavaScript (ES6+)" level="85%" animate={isVisible} />
              <SkillItem name="TypeScript" level="80%" animate={isVisible} />
            </div>
          </div>
          <div className={styles.skillCategory}>
            <h3><i className="fas fa-server"></i> Backend</h3>
            <div className={styles.skillList}>
              <SkillItem name="Node.js" level="75%" animate={isVisible} />
              <SkillItem name="Python" level="70%" animate={isVisible} />
              <SkillItem name="Dart (Flutter)" level="65%" animate={isVisible} />
            </div>
          </div>
          <div className={styles.skillCategory}>
            <h3><i className="fas fa-database"></i> Bases de Datos</h3>
            <div className={styles.skillList}>
              <SkillItem name="PostgreSQL" level="80%" animate={isVisible} />
              <SkillItem name="MongoDB" level="75%" animate={isVisible} />
            </div>
          </div>
          <div className={styles.skillCategory}>
            <h3><i className="fas fa-tools"></i> Herramientas</h3>
            <div className={styles.skillList}>
              <SkillItem name="Git & GitHub" level="90%" animate={isVisible} />
              <SkillItem name="Docker" level="85%" animate={isVisible} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
