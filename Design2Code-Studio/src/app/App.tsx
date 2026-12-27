import { useEffect } from 'react';
import { ArrowLeft, Plus, X } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { WelcomeView } from '../features/welcome/WelcomeView';
import { DashboardView } from '../features/dashboard/DashboardView';
import { Button } from '../components/ui/Button';
import { useAppStore } from '../stores/app.store';
import { useProjectStore } from '../stores/project.store';
function CreateEntry() {
  const navigate = useAppStore(s => s.navigate);
  return <div className="create-entry"><span className="section-kicker">PROJECTS / NEW</span><h1>Create a project</h1><p>Project creation, templates, and the initial canvas are scheduled for Phase 1, Task 3. No project has been created yet.</p><div className="create-preview"><Plus size={27}/><strong>New project workflow</strong><span>Available in Task 3</span></div><Button onClick={() => navigate(useProjectStore.getState().projects.length ? 'dashboard' : 'welcome')} icon={<ArrowLeft size={16}/>}>Back</Button></div>;
}
export default function App() {
  const initialize = useAppStore(s => s.initialize);
  const initialized = useAppStore(s => s.initialized);
  const screen = useAppStore(s => s.screen);
  const notification = useAppStore(s => s.notification);
  const dismiss = useAppStore(s => s.dismissNotification);
  const load = useProjectStore(s => s.load);
  const warning = useProjectStore(s => s.warning);
  useEffect(() => { const count = load(); initialize(count > 0); }, [load, initialize]);
  useEffect(() => { if (!notification) return; const timer = window.setTimeout(dismiss, 4500); return () => window.clearTimeout(timer); }, [notification, dismiss]);
  return <AppShell>
    {!initialized ? <div className="loading-state" role="status">Loading your workspace…</div> :
      screen === 'welcome' ? <WelcomeView/> : screen === 'create-entry' ? <CreateEntry/> :
      <DashboardView section={screen === 'workspace' ? 'dashboard' : screen}/>}
    {warning && <div className="history-warning" role="alert">{warning}</div>}
    {notification && <div className={`toast toast-${notification.kind}`} role={notification.kind === 'error' ? 'alert' : 'status'}><span>{notification.message}</span><button type="button" aria-label="Dismiss notification" onClick={dismiss}><X size={16}/></button></div>}
  </AppShell>;
}
