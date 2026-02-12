'use client';

import React from 'react';
import styles from '@/styles/main.module.css';
import animStyles from '@/styles/animations.module.css';
import clsx from 'clsx';
import { useReveal } from '@/hooks/useReveal';
import { Repo } from '@/lib/github';

interface ProjectsClientProps {
  projects: Repo[];
}

const ProjectsClient = ({ projects }: ProjectsClientProps) => {
  const { ref, isVisible } = useReveal();

  return (
    <section 
      id="projects" 
      ref={ref}
      className={clsx(
        styles.projects, 
        animStyles.sectionReveal, 
        isVisible && animStyles.sectionRevealActive
      )}
    >
      <div className="container">
        <h2 className="section-title">Proyectos Destacados</h2>
        
        {projects.length === 0 && (
          <div className={styles.error}>
            <p>No se pudieron cargar los proyectos. <a href="https://github.com/andersontyson" target="_blank" rel="noopener noreferrer">Ver en GitHub</a></p>
          </div>
        )}

        <div className={styles.projectsGrid}>
          {projects.map((repo) => (
            <div key={repo.name} className={styles.projectCard}>
              <h3>{repo.name}</h3>
              <p>{repo.description || 'Sin descripción disponible.'}</p>
              <div className={styles.projectTags}>
                {repo.language && <span className={styles.tag}>{repo.language}</span>}
              </div>
              <div className={styles.projectLinks}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  Ver Código <i className="fas fa-external-link-alt"></i>
                </a>
                <div className={styles.projectStats}>
                  {repo.stargazers_count > 0 && (
                    <span><i className="fas fa-star"></i> {repo.stargazers_count}</span>
                  )}
                  {repo.lastCommitDate && (
                    <span><i className="fas fa-history"></i> {repo.lastCommitDate}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsClient;
