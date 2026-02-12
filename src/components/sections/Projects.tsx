import React from 'react';
import { fetchGitHubRepos, Repo } from '@/lib/github';
import ProjectsClient from './ProjectsClient';

const Projects = async () => {
  let projects: Repo[] = [];
  try {
    projects = await fetchGitHubRepos();
  } catch (error) {
    console.error('Error fetching projects:', error);
  }

  return <ProjectsClient projects={projects} />;
};

export default Projects;
