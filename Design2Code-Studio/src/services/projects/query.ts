import type { ProjectFilter, ProjectMetadata, ProjectSort } from '../../types/project';
export function queryProjects(projects: ProjectMetadata[], query: string, sort: ProjectSort, filter: ProjectFilter, now = Date.now()): ProjectMetadata[] {
  const q = query.trim().toLocaleLowerCase();
  const cutoff = now - 30 * 24 * 60 * 60 * 1000;
  return projects.filter(p => (!q || [p.name, p.path, p.projectType, p.framework].some(x => x?.toLocaleLowerCase().includes(q))) &&
    (filter === 'all' || (filter === 'favorites' ? p.isFavorite : Date.parse(p.updatedAt) >= cutoff)))
    .sort((a,b) => sort === 'az' ? a.name.localeCompare(b.name) : sort === 'za' ? b.name.localeCompare(a.name) :
      sort === 'oldest' ? Date.parse(a.updatedAt) - Date.parse(b.updatedAt) : Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}
