import type { PortfolioProject, ProjectCategory } from '../data/portfolio';

export const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'Fintech', 'EdTech', 'Web App'];

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory,
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(
  projects: PortfolioProject[],
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    Fintech: 0,
    EdTech: 0,
    'Web App': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}
