import { useMemo, useState } from 'react';
import { queryProjects } from '../../services/projects/query';
import { Folder, LayoutDashboard, Layers3, Settings2, Plus, Search, X, Grid2X2, List, SlidersHorizontal, Clock3, Star, FolderOpen, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useProjectStore } from '../../stores/project.store';
import { useAppStore } from '../../stores/app.store';
import type { ProjectFilter, ProjectSort } from '../../types/project';
import { ProjectCards } from '../projects/ProjectCards';
import { browseForProject, startProjectCreation } from '../../services/projects/actions';

type Section = 'dashboard' | 'projects' | 'templates' | 'settings';
const navigation: { group: string; items: { id: Section; label: string; icon: typeof Folder }[] }[] = [
  {group:'WORKSPACE',items:[{id:'dashboard',label:'Dashboard',icon:LayoutDashboard},{id:'projects',label:'Projects',icon:Folder}]},
  {group:'LIBRARY',items:[{id:'templates',label:'Templates',icon:Layers3}]},
  {group:'PREFERENCES',items:[{id:'settings',label:'Settings',icon:Settings2}]},
];
export function DashboardView({ section }: { section: Section }) {
  const projects = useProjectStore(s => s.projects);
  const view = useProjectStore(s => s.view);
  const setView = useProjectStore(s => s.setView);
  const navigate = useAppStore(s => s.navigate);
  const [query,setQuery] = useState('');
  const [sort,setSort] = useState<ProjectSort>('recent');
  const [filter,setFilter] = useState<ProjectFilter>('all');
  const [collapsed,setCollapsed] = useState(false);
  const results = useMemo(() => queryProjects(projects,query,sort,filter), [projects,query,sort,filter]);
  const recentlyAdded = projects.filter(p => Date.parse(p.updatedAt) >= Date.now()-30*24*60*60*1000).length;
  const isProjects = section === 'dashboard' || section === 'projects';
  return <div className="dashboard-shell">
    <aside className={`dashboard-sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Workspace navigation">
      <button className="sidebar-collapse" onClick={() => setCollapsed(v => !v)} type="button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}</button>
      {navigation.map(group => <div className="sidebar-group" key={group.group}><div className="sidebar-caption">{!collapsed && group.group}</div>{group.items.map(item => <button type="button" key={item.id} className={`sidebar-link ${section===item.id ? 'selected' : ''}`} title={item.label} aria-current={section===item.id ? 'page' : undefined} onClick={() => navigate(item.id)}><item.icon size={18}/>{!collapsed && <span>{item.label}</span>}</button>)}</div>)}
      <div className="sidebar-bottom">{!collapsed && <span>DESIGN2CODE / 0.1</span>}</div>
    </aside>
    <section className="dashboard-main">
      {isProjects ? <>
        <div className="dashboard-heading"><div><span className="section-kicker">WORKSPACE / {section.toUpperCase()}</span><h1>{section==='dashboard' ? 'Dashboard' : 'Projects'}</h1><p>Manage your design projects.</p></div><Button variant="primary" onClick={startProjectCreation} icon={<Plus size={17}/>}>New Project</Button></div>
        {section==='dashboard' && <div className="overview-grid"><div className="overview-card"><div><span>TOTAL PROJECTS</span><Folder size={18}/></div><strong>{projects.length}</strong><small>Files added to local history</small></div><div className="overview-card"><div><span>RECENTLY ADDED</span><Clock3 size={18}/></div><strong>{recentlyAdded}</strong><small>Added within the last 30 days</small></div></div>}
        <div className="project-section-heading"><div><span className="section-kicker">LIBRARY</span><h2>{section==='dashboard' ? 'Recent Projects' : 'All Projects'}</h2></div><Button onClick={() => void browseForProject()} icon={<FolderOpen size={17}/>}>Browse .d2c</Button></div>
        <div className="project-toolbar"><label className="project-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects"/>{query && <button type="button" aria-label="Clear search" onClick={()=>setQuery('')}><X size={16}/></button>}</label>
          <label className="select-wrap"><SlidersHorizontal size={15}/><select aria-label="Filter projects" value={filter} onChange={e=>setFilter(e.target.value as ProjectFilter)}><option value="all">All projects</option><option value="favorites">Favorites</option><option value="recent">Last 30 days</option></select></label>
          <label className="select-wrap"><select aria-label="Sort projects" value={sort} onChange={e=>setSort(e.target.value as ProjectSort)}><option value="recent">Recently added</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option><option value="oldest">Oldest first</option></select></label>
          <div className="view-switch" aria-label="Project display mode"><button type="button" className={view==='grid'?'active':''} onClick={()=>setView('grid')} aria-label="Grid view" aria-pressed={view==='grid'}><Grid2X2 size={17}/></button><button type="button" className={view==='list'?'active':''} onClick={()=>setView('list')} aria-label="List view" aria-pressed={view==='list'}><List size={17}/></button></div>
        </div>
        {results.length ? <ProjectCards projects={results} view={view}/> : <div className="dashboard-empty"><div className="empty-icon">{filter==='favorites'?<Star size={25}/>:<FolderOpen size={25}/>}</div><h3>{projects.length===0?'No projects in your history': 'No matching projects'}</h3><p>{projects.length===0?'Browse for an existing .d2c file to start your recent project list.':'Try a different search or filter.'}</p>{projects.length===0?<Button onClick={()=>void browseForProject()}>Browse projects</Button>:<Button onClick={()=>{setQuery('');setFilter('all');}}>Clear filters</Button>}</div>}
      </> : <div className="placeholder-screen"><span className="section-kicker">PREFERENCES / LIBRARY</span><h1>{section==='templates'?'Templates':'Settings'}</h1><p>{section==='templates'?'The template library will be implemented in a later phase.':'The full settings interface is scheduled for a later task.'}</p><Button onClick={()=>navigate('dashboard')}>Back to Dashboard</Button></div>}
    </section>
  </div>;
}
