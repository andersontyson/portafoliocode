import { GITHUB_USERNAME } from './constants';

const BASE_URL = 'https://api.github.com';

export interface Repo {
  name: string;
  description: string;
  html_url: string;
  language: string;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
  lastCommitDate?: string | null;
}

export async function fetchGitHubRepos(): Promise<Repo[]> {
  const response = await fetch(
    `${BASE_URL}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
    {
      next: { revalidate: 3600 }, // Cache for 1 hour
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch repos from GitHub');
  }

  const repos: Repo[] = await response.json();
  
  // Filter and sort repos
  const filteredRepos = repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);

  // Fetch last commit date for each repo
  const repoWithCommits = await Promise.all(
    filteredRepos.map(async (repo) => {
      const commitDate = await fetchLastCommitDate(repo.name);
      return { ...repo, lastCommitDate: commitDate };
    })
  );

  return repoWithCommits;
}

async function fetchLastCommitDate(repoName: string): Promise<string | null> {
  try {
    const response = await fetch(
      `${BASE_URL}/repos/${GITHUB_USERNAME}/${repoName}/commits?per_page=1`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) return null;
    const commits = await response.json();
    
    if (commits.length > 0) {
      return new Date(commits[0].commit.author.date).toLocaleDateString();
    }
    return null;
  } catch (error) {
    return null;
  }
}
