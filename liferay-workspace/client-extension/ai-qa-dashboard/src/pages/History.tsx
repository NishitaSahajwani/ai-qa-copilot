import { ArrowDownUp, CalendarDays, Search } from 'lucide-react';
import { useState } from 'react';
import RecentScans from '../components/dashboard/RecentScans';
import type { ScanRecord } from '../types';

interface HistoryProps { scans: ScanRecord[]; search: string; onOpenScan: (id: string) => void; }

export default function History({ scans, search, onOpenScan }: HistoryProps) {
  const [localSearch, setLocalSearch] = useState('');
  const [sortNewest, setSortNewest] = useState(true);
  const query = `${search} ${localSearch}`.trim().toLowerCase();
  const filtered = scans.filter((scan) => `${scan.domain} ${scan.url}`.toLowerCase().includes(query)).sort((a, b) => sortNewest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  return <div className="page-content">
    <div className="page-heading"><p className="eyebrow">YOUR SCAN ACTIVITY</p><h1>Scan history</h1><p className="page-subtitle">Track scan results and accessibility progress over time.</p></div>
    <div className="history-highlights"><article><span className="highlight-icon"><CalendarDays size={18}/></span><span><small>Scans this month</small><strong>{scans.length}</strong></span></article><article><span className="highlight-icon highlight-green">↗</span><span><small>Average score</small><strong>{scans.length ? Math.round(scans.reduce((sum, scan) => sum + scan.score, 0) / scans.length) : 0}<small>%</small></strong></span></article><article><span className="highlight-icon highlight-violet">✓</span><span><small>Websites monitored</small><strong>{new Set(scans.map((scan) => scan.domain)).size}</strong></span></article></div>
    <section className="panel history-panel"><div className="panel-heading"><div><h2>All scans</h2><p>{filtered.length} scan{filtered.length === 1 ? '' : 's'} in your workspace</p></div></div><div className="filter-bar"><label className="table-search"><Search size={16}/><span className="sr-only">Search scan history</span><input placeholder="Search websites..." value={localSearch} onChange={(event) => setLocalSearch(event.target.value)}/></label><button className="select-button" onClick={() => setSortNewest((newest) => !newest)}><ArrowDownUp size={15}/>{sortNewest ? 'Newest first' : 'Oldest first'}</button></div><RecentScans scans={filtered} onOpen={onOpenScan}/><div className="table-footer">Showing {filtered.length} scans <span>Scan history is stored locally for this demo session.</span></div></section>
  </div>;
}
