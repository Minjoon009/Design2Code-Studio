export interface ProjectMetadata {
  id: string;
  name: string;
  path: string;
  projectType?: string;
  framework?: string;
  thumbnailPath?: string;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}
export type ProjectSort = 'recent' | 'oldest' | 'az' | 'za';
export type ProjectFilter = 'all' | 'favorites' | 'recent';
export type ProjectView = 'grid' | 'list';
