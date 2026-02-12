'use client';

import React, { useState } from 'react';
import styles from '@/styles/main.module.css';
import animStyles from '@/styles/animations.module.css';
import clsx from 'clsx';
import { useReveal } from '@/hooks/useReveal';
import Button from '@/components/ui/Button';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/lib/constants';

const Contact = () => {
  const { ref, isVisible } = useReveal();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        alert('¡Gracias! Tu mensaje ha sido "enviado" (simulación CRM).');
      } else {
        throw new Error('Error al enviar');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      alert('Hubo un error al enviar el mensaje. Inténtalo de nuevo.');
    } finally {
      setStatus('idle');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section 
      id="contact" 
      ref={ref}
      className={clsx(
        styles.contact, 
        animStyles.sectionReveal, 
        isVisible && animStyles.sectionRevealActive
      )}
    >
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <div className={styles.contactContainer}>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <input 
                type="text" 
                name="name" 
                placeholder="Nombre" 
                required 
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className={styles.formGroup}>
              <input 
                type="email" 
                name="email" 
                placeholder="Email" 
                required 
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className={styles.formGroup}>
              <textarea 
                name="message" 
                placeholder="Mensaje" 
                rows={5} 
                required 
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <Button type="submit" variant="primary" disabled={status === 'loading'}>
              {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
            </Button>
          </form>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <i className="fas fa-envelope"></i>
              <p>{CONTACT_EMAIL}</p>
            </div>
            <div className={styles.contactItem}>
              <i className="fas fa-map-marker-alt"></i>
              <p>Santo Domingo, República Dominicana</p>
            </div>
            <div className={styles.socialLinks}>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
