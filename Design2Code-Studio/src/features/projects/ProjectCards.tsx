import { Folder, Star, MoreHorizontal, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { ProjectMetadata, ProjectView } from '../../types/project';
import { useProjectStore } from '../../stores/project.store';
import { openProjectEntry } from '../../services/projects/actions';
function dateLabel(value: string) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}
function ProjectCard({ project, view }: { project: ProjectMetadata; view: ProjectView }) {
  const toggleFavorite = useProjectStore(s => s.toggleFavorite);
  const [menuOpen, setMenuOpen] = useState(false);
  return <article className={`project-card ${view === 'list' ? 'project-card-list' : ''}`}>
    <button className="project-open" type="button" onClick={openProjectEntry} aria-label={`Open ${project.name}`}>
      <div className="project-art"><Folder size={28} strokeWidth={1.4}/><span>.d2c</span></div>
      <div className="project-info"><strong title={project.name}>{project.name}</strong><span>{project.framework || project.projectType || 'Design2Code project'}</span><small title={project.path}>{project.path}</small><small>Added {dateLabel(project.updatedAt)}</small></div>
    </button>
    <div className="project-actions">
      <button type="button" className={`tiny-icon ${project.isFavorite ? 'is-favorite' : ''}`} aria-label={project.isFavorite ? `Unfavorite ${project.name}` : `Favorite ${project.name}`} aria-pressed={project.isFavorite} onClick={() => toggleFavorite(project.id)}><Star size={17} fill={project.isFavorite ? 'currentColor' : 'none'}/></button>
      <div className="menu-wrap"><button type="button" className="tiny-icon" aria-label={`Actions for ${project.name}`} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><MoreHorizontal size={18}/></button>
        {menuOpen && <div className="project-menu"><button type="button" onClick={() => {setMenuOpen(false);openProjectEntry();}}><ExternalLink size={14}/> Open project</button></div>}
      </div>
    </div>
  </article>;
}
export function ProjectCards({ projects, view }: { projects: ProjectMetadata[]; view: ProjectView }) {
  return <div className={view === 'grid' ? 'project-grid' : 'project-list'}>{projects.map(p => <ProjectCard key={p.id} project={p} view={view}/>)}</div>;
}
