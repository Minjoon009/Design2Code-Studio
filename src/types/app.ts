export type AppScreen = 'welcome' | 'dashboard' | 'projects' | 'workspace' | 'settings' | 'templates' | 'create-entry';
export type Theme = 'dark';
export interface AppNotification { id: number; message: string; kind: 'info' | 'error' | 'success' }
