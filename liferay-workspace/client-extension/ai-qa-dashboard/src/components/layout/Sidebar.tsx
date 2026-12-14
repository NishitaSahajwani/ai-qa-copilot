import { AlertCircle, Clock3, LayoutDashboard, ScanSearch, Settings, ShieldCheck, Sparkles } from 'lucide-react';
import type { PageName } from '../../types';

const navigation = [
  { label: 'Overview', icon: LayoutDashboard, page: 'overview' as const, href: '#/' },
  { label: 'New scan', icon: ScanSearch, page: 'new-scan' as const, href: '#/new-scan' },
  { label: 'Issues', icon: AlertCircle, page: 'issues' as const, href: '#/issues' },
  { label: 'Scan history', icon: Clock3, page: 'history' as const, href: '#/history' },
];

export default function Sidebar({ activePage }: { activePage: PageName }) {
  const selectedPage = activePage === 'results' ? 'history' : activePage;
  return (
    <aside className="sidebar">
      <a className="sidebar-brand" href="#/" aria-label="QA Copilot home">
        <span className="brand-icon"><ShieldCheck size={21} aria-hidden="true" /></span>
        <span className="brand-copy"><strong>QA Copilot</strong><small>ACCESSIBILITY STUDIO</small></span>
      </a>
      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map(({ label, icon: Icon, page, href }) => (
            <a key={page} href={href} aria-label={label} className={`nav-item ${selectedPage === page ? 'active' : ''}`} aria-current={selectedPage === page ? 'page' : undefined}>
              <Icon size={18} aria-hidden="true" /><span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
      <div className="sidebar-bottom">
        <div className="ai-card"><span className="ai-card-icon"><Sparkles size={17} aria-hidden="true" /></span><strong>Accessibility, made clearer.</strong><p>Turn scan results into practical next steps with AI-powered guidance.</p><a href="#/issues">Explore insights <span aria-hidden="true">→</span></a></div>
        <a href="#/settings" aria-label="Settings" className={`nav-item ${selectedPage === 'settings' ? 'active' : ''}`} aria-current={selectedPage === 'settings' ? 'page' : undefined}><Settings size={18} aria-hidden="true" /><span>Settings</span></a>
        <div className="workspace-switcher"><span className="workspace-avatar">W</span><span><strong>Acme workspace</strong><small>Free plan</small></span><span className="workspace-more" aria-hidden="true">···</span></div>
      </div>
    </aside>
  );
}
