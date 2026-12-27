import { ArrowUpRight, FolderOpen, Plus, LayoutDashboard, FolderClock, Settings2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useProjectStore } from '../../stores/project.store';
import { useAppStore } from '../../stores/app.store';
import { browseForProject, openProjectEntry, startProjectCreation } from '../../services/projects/actions';
export function WelcomeView() {
  const projects = useProjectStore(s => s.projects);
  const navigate = useAppStore(s => s.navigate);
  return <div className="entry-page">
    <div className="entry-kicker">WELCOME TO YOUR WORKSPACE <span> / 0.1.0</span></div>
    <div className="entry-hero"><div className="entry-eyebrow">DESIGN2CODE STUDIO</div><h1>Design visually.<br/><span>Build intelligently.</span></h1><p>Create beautiful interfaces and turn them into clean, reusable React code.</p></div>
    <div className="entry-actions">
      <button type="button" className="entry-action primary-action" onClick={startProjectCreation}><span className="action-symbol"><Plus size={22}/></span><span className="action-title">Create New Project <ArrowUpRight size={17}/></span><span className="action-description">Start with a blank canvas or a ready-made template.</span></button>
      <button type="button" className="entry-action" onClick={() => void browseForProject()}><span className="action-symbol"><FolderOpen size={22}/></span><span className="action-title">Open Existing Project <ArrowUpRight size={17}/></span><span className="action-description">Continue working on a project stored on your computer.</span></button>
    </div>
    <section className="entry-recent" aria-labelledby="recent-heading"><div className="section-heading"><div><span className="section-kicker">YOUR WORK</span><h2 id="recent-heading">Recent Projects</h2></div>{projects.length > 0 && <Button variant="ghost" onClick={() => navigate('dashboard')} icon={<LayoutDashboard size={16}/>}>View dashboard</Button>}</div>
      {projects.length ? <div className="recent-list">{projects.slice(0,4).map(p => <button type="button" key={p.id} onClick={openProjectEntry} className="recent-item"><FolderClock size={18}/><span><strong>{p.name}</strong><small title={p.path}>{p.path}</small></span><ArrowUpRight size={16}/></button>)}</div> : <div className="entry-empty"><FolderClock size={24}/><div><strong>Your recent projects will appear here.</strong><p>Create a new project to get started, or browse for an existing .d2c file.</p></div><Button onClick={() => void browseForProject()}>Browse projects</Button></div>}
    </section>
    <div className="entry-bottom"><span>DESIGN2CODE STUDIO <span className="muted">· VERSION 0.1.0</span></span><button type="button" onClick={() => navigate('settings')}><Settings2 size={15}/> Preferences</button></div>
  </div>;
}
