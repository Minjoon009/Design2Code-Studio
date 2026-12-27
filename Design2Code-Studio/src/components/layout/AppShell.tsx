import type { ReactNode } from 'react';
import { Blocks, CircleHelp, Settings2 } from 'lucide-react';
import { APP_NAME } from '../../constants/app';
import { useAppStore } from '../../stores/app.store';
import { Button } from '../ui/Button';
export function AppShell({ children }: { children: ReactNode }) {
  const notify = useAppStore(s => s.notify);
  return <div className="app-shell">
    <header className="titlebar"><div className="brand"><span className="brand-mark"><Blocks size={17}/></span><span>{APP_NAME}</span></div>
      <div className="titlebar-right"><span className="release-pill">STUDIO · 0.1</span><Button variant="ghost" aria-label="About this build" title="About this build" onClick={() => notify('Design2Code Studio · Phase 1 / Task 2 welcome and dashboard')} icon={<CircleHelp size={17}/>}/><Button variant="ghost" aria-label="Settings availability" title="Settings" onClick={() => useAppStore.getState().navigate('settings')} icon={<Settings2 size={17}/>}/></div>
    </header><main className="main-area">{children}</main>
    <footer className="statusbar"><span><span className="status-dot"/> Ready</span><span>LOCAL DESKTOP · NO CLOUD CONNECTION</span></footer>
  </div>;
}
