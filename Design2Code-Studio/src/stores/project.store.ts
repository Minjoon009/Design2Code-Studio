import { create } from 'zustand';
import type { ProjectMetadata, ProjectView } from '../types/project';
import { addSelectedPath, readHistory, readView, writeHistory, writeView } from '../services/projects/history';
interface ProjectState {
  projects: ProjectMetadata[];
  loaded: boolean;
  warning: string | null;
  view: ProjectView;
  load: () => number;
  registerSelectedFile: (path: string) => void;
  toggleFavorite: (id: string) => void;
  setView: (view: ProjectView) => void;
}
export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [], loaded: false, warning: null, view: 'grid',
  load: () => {
    const { projects, warning } = readHistory();
    set({ projects, warning: warning ?? null, loaded: true, view: readView() });
    return projects.length;
  },
  registerSelectedFile: (path) => {
    const projects = addSelectedPath(get().projects, path);
    writeHistory(projects);
    set({ projects });
  },
  toggleFavorite: (id) => {
    const projects = get().projects.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p);
    writeHistory(projects);
    set({ projects });
  },
  setView: (view) => { writeView(view); set({ view }); },
}));
