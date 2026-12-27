import type { ProjectMetadata, ProjectView } from '../../types/project';
const HISTORY_KEY = 'design2code.project-history.v1';
const VIEW_KEY = 'design2code.project-view.v1';
const MAX_HISTORY = 200;
export type HistoryResult = { projects: ProjectMetadata[]; warning?: string };

function validProject(value: unknown): value is ProjectMetadata {
  if (!value || typeof value !== 'object') return false;
  const p = value as Record<string, unknown>;
  return typeof p.id === 'string' && p.id.length > 0 && typeof p.name === 'string' && p.name.length > 0 &&
    typeof p.path === 'string' && p.path.length > 0 && typeof p.createdAt === 'string' &&
    !Number.isNaN(Date.parse(p.createdAt)) && typeof p.updatedAt === 'string' &&
    !Number.isNaN(Date.parse(p.updatedAt)) && typeof p.isFavorite === 'boolean' &&
    (p.projectType === undefined || typeof p.projectType === 'string') &&
    (p.framework === undefined || typeof p.framework === 'string') &&
    (p.thumbnailPath === undefined || typeof p.thumbnailPath === 'string');
}
export function readHistory(storage: Pick<Storage, 'getItem'> = localStorage): HistoryResult {
  try {
    const raw = storage.getItem(HISTORY_KEY);
    if (!raw) return { projects: [] };
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return { projects: [], warning: 'Project history has an invalid format. Your project files were not changed.' };
    const valid = data.filter(validProject).slice(0, MAX_HISTORY);
    return { projects: valid, warning: valid.length !== data.length ? 'Some invalid history entries were skipped. Your project files were not changed.' : undefined };
  } catch (error) {
    console.warn('Could not read project history', error);
    return { projects: [], warning: 'Project history could not be read. You can still browse for project files.' };
  }
}
export function writeHistory(projects: ProjectMetadata[], storage: Pick<Storage, 'setItem'> = localStorage): void {
  storage.setItem(HISTORY_KEY, JSON.stringify(projects.slice(0, MAX_HISTORY)));
}
export function addSelectedPath(projects: ProjectMetadata[], path: string): ProjectMetadata[] {
  const normalized = path.trim();
  if (!/\.d2c$/i.test(normalized)) throw new Error('Select a .d2c project file.');
  const name = normalized.split(/[\\/]/).pop()?.replace(/\.d2c$/i, '') || 'Untitled project';
  const old = projects.find(p => p.path.toLowerCase() === normalized.toLowerCase());
  const now = new Date().toISOString();
  const project: ProjectMetadata = old ?? { id: crypto.randomUUID(), name, path: normalized, createdAt: now, updatedAt: now, isFavorite: false };
  return [project, ...projects.filter(p => p.id !== project.id)].slice(0, MAX_HISTORY);
}
export function readView(storage: Pick<Storage, 'getItem'> = localStorage): ProjectView {
  try { return storage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid'; } catch { return 'grid'; }
}
export function writeView(view: ProjectView, storage: Pick<Storage, 'setItem'> = localStorage): void {
  storage.setItem(VIEW_KEY, view);
}
