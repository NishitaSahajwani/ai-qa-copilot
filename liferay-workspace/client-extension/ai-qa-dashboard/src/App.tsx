import { useEffect, useMemo, useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import { initialScans, sampleIssues } from './data/mockScans';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Issues from './pages/Issues';
import NewScan from './pages/NewScan';
import ScanResults from './pages/ScanResults';
import Settings from './pages/Settings';
import type { PageName, ScanRecord } from './types';

function readLocation(): { page: PageName; scanId?: string } {
  const hash = window.location.hash || '#/';
  const [path, query = ''] = hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  const page = path.replace(/^\//, '') || 'overview';
  if (page === 'new-scan' || page === 'issues' || page === 'history' || page === 'settings' || page === 'results') {
    return { page, scanId: params.get('id') ?? undefined };
  }
  return { page: 'overview' };
}

export default function App() {
  const [location, setLocation] = useState(readLocation);
  const [scans, setScans] = useState<ScanRecord[]>(initialScans);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const updateLocation = () => setLocation(readLocation());
    window.addEventListener('hashchange', updateLocation);
    return () => window.removeEventListener('hashchange', updateLocation);
  }, []);

  const navigate = (hash: string) => { window.location.hash = hash; };
  const openScan = (id: string) => navigate(`#/results?id=${encodeURIComponent(id)}`);
  const currentScan = useMemo(() => scans.find((scan) => scan.id === location.scanId) ?? scans[0], [location.scanId, scans]);

  const startScan = (url: string) => {
    const parsed = new URL(url);
    const scan: ScanRecord = {
      id: `scan-${Date.now()}`,
      url,
      domain: parsed.hostname.replace(/^www\./, ''),
      date: new Date().toISOString(),
      score: 89,
      status: 'Completed',
      issues: sampleIssues.slice(0, 4),
    };
    setScans((current) => [scan, ...current]);
    openScan(scan.id);
  };

  let page = <Dashboard scans={scans} search={search} onNavigate={navigate} onOpenScan={openScan} />;
  if (location.page === 'new-scan') page = <NewScan onBack={() => navigate('#/')} onSubmit={startScan} />;
  if (location.page === 'issues') page = <Issues scans={scans} search={search} onOpenScan={openScan} />;
  if (location.page === 'history') page = <History scans={scans} search={search} onOpenScan={openScan} />;
  if (location.page === 'settings') page = <Settings />;
  if (location.page === 'results' && currentScan) page = <ScanResults scan={currentScan} onBack={() => navigate('#/history')} onNewScan={() => navigate('#/new-scan')} />;

  return <div className="app-layout">
    <Sidebar activePage={location.page} />
    <div className="app-main">
      <Header searchValue={search} onSearchChange={setSearch} />
      <main id="main-content" tabIndex={-1}>{page}</main>
      <footer className="app-footer"><span>© 2026 QA Copilot</span><span>Making the web more accessible, one scan at a time.</span></footer>
    </div>
  </div>;
}
