import React from 'react';
import styles from '@/styles/layout.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Anderson Tyson. Todos los derechos reservados.</p>
        <div className={styles.footerLinks}>
          <a href="#hero">Inicio</a>
          <a href="#about">Sobre Mí</a>
          <a href="/cv/Anderson_Tyson_CV.pdf" download>Descargar CV</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
