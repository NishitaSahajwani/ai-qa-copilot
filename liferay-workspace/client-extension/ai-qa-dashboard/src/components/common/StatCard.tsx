import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  tone: 'violet' | 'red' | 'amber' | 'green';
}

export default function StatCard({ label, value, change, icon: Icon, tone }: StatCardProps) {
  return (
    <article className="stat-card">
      <div className={`stat-icon tone-${tone}`}><Icon size={19} aria-hidden="true" /></div>
      <p className="stat-label">{label}</p>
      <div className="stat-value-row"><strong>{value}</strong><span className="stat-change">{change}</span></div>
    </article>
  );
}
