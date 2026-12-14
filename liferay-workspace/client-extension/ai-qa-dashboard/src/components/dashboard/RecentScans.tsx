import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { ScanRecord } from '../../types';

interface RecentScansProps {
  scans: ScanRecord[];
  onOpen: (scanId: string) => void;
  compact?: boolean;
}

export default function RecentScans({ scans, onOpen, compact = false }: RecentScansProps) {
  const visibleScans = compact ? scans.slice(0, 4) : scans;
  return (
    <div className="table-wrap">
      <table className="data-table">
        <caption className="sr-only">Website scan results</caption>
        <thead><tr><th scope="col">Website</th><th scope="col">Date</th><th scope="col">Issues</th><th scope="col">Score</th><th scope="col"><span className="sr-only">Open scan</span></th></tr></thead>
        <tbody>
          {visibleScans.map((scan) => (
            <tr key={scan.id}>
              <td><button className="website-link" onClick={() => onOpen(scan.id)}><span className="site-avatar">{scan.domain.slice(0, 1).toUpperCase()}</span><span><strong>{scan.domain}</strong><small>{scan.url}</small></span><ExternalLink size={13} aria-hidden="true" /></button></td>
              <td>{new Date(scan.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
              <td><span className="issue-count">{scan.issues.reduce((total, item) => total + item.occurrences, 0)} issues</span></td>
              <td><span className={`score-pill ${scan.score >= 90 ? 'score-good' : scan.score >= 80 ? 'score-mid' : 'score-low'}`}>{scan.score}</span></td>
              <td><button className="icon-link" aria-label={`View scan for ${scan.domain}`} onClick={() => onOpen(scan.id)}><ArrowUpRight size={17} /></button></td>
            </tr>
          ))}
          {visibleScans.length === 0 && <tr><td colSpan={5} className="empty-cell">No scans match your search.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
