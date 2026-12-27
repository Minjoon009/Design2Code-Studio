import { create } from 'zustand';
import type { AppNotification, AppScreen, Theme } from '../types/app';
interface AppState {
  theme: Theme;
  screen: AppScreen;
  initialized: boolean;
  notification: AppNotification | null;
  initialize: (hasProjects: boolean) => void;
  navigate: (screen: AppScreen) => void;
  notify: (message: string, kind?: AppNotification['kind']) => void;
  dismissNotification: () => void;
}
export const useAppStore = create<AppState>((set) => ({
  theme: 'dark', screen: 'welcome', initialized: false, notification: null,
  initialize: (hasProjects) => set({ initialized: true, screen: hasProjects ? 'dashboard' : 'welcome' }),
  navigate: (screen) => set({ screen }),
  notify: (message, kind = 'info') => set({ notification: { id: Date.now(), message, kind } }),
  dismissNotification: () => set({ notification: null }),
}));
