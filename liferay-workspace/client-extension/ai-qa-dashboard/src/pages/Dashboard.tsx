import {
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  Globe2,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { scoreHistory } from "../data/mockScans";
import type { ScanRecord } from "../types";
import RecentScans from "../components/dashboard/RecentScans";
import StatCard from "../components/common/StatCard";

interface DashboardProps {
  scans: ScanRecord[];
  search: string;
  onNavigate: (hash: string) => void;
  onOpenScan: (id: string) => void;
}

export default function Dashboard({
  scans,
  search,
  onNavigate,
  onOpenScan,
}: DashboardProps) {
  const query = search.trim().toLowerCase();
  const filteredScans = scans.filter((scan) =>
    `${scan.domain} ${scan.url}`.toLowerCase().includes(query),
  );
  const issueTotal = scans.reduce(
    (total, scan) =>
      total +
      scan.issues.reduce(
        (scanTotal, issue) => scanTotal + issue.occurrences,
        0,
      ),
    0,
  );
  const criticalTotal = scans.reduce(
    (total, scan) =>
      total +
      scan.issues
        .filter((issue) => issue.severity === "Critical")
        .reduce((sum, issue) => sum + issue.occurrences, 0),
    0,
  );
  const averageScore = scans.length
    ? Math.round(
        scans.reduce((total, scan) => total + scan.score, 0) / scans.length,
      )
    : 0;

  return (
    <div className="page-content">
      <div className="page-heading heading-with-action">
        <div>
          <p className="eyebrow">MONDAY, DECEMBER 14, 2026</p>
          <h1>
            Good morning, Alex <span aria-hidden="true">✦</span>
          </h1>
          <p className="page-subtitle">
            Here’s what’s happening across your websites.
          </p>
        </div>
        <button
          className="button button-primary"
          onClick={() => onNavigate("#/new-scan")}
        >
          <ScanLine size={17} /> Start a new scan
        </button>
      </div>
      <section className="stats-grid" aria-label="Accessibility overview">
        <StatCard
          label="Total scans"
          value={String(scans.length).padStart(2, "0")}
          change="+12.5% this month"
          icon={ScanLine}
          tone="violet"
        />
        <StatCard
          label="Issues detected"
          value={String(issueTotal)}
          change="Across all websites"
          icon={CircleAlert}
          tone="red"
        />
        <StatCard
          label="Critical issues"
          value={String(criticalTotal)}
          change="Needs attention"
          icon={ShieldCheck}
          tone="amber"
        />
        <StatCard
          label="Average score"
          value={`${averageScore}%`}
          change="↑ 8 points this month"
          icon={Globe2}
          tone="green"
        />
      </section>
      <section className="dashboard-grid">
        <article className="panel score-panel">
          <div className="panel-heading">
            <div>
              <h2>Accessibility score</h2>
              <p>Average score across your scans</p>
            </div>
            <button
              className="text-button"
              onClick={() => onNavigate("#/history")}
            >
              View history <ArrowRight size={15} />
            </button>
          </div>
          <div className="chart-summary">
            <div>
              <strong>{averageScore}</strong>
              <span className="chart-percent">%</span>
              <span className="trend-chip">
                <ArrowUpRight size={13} /> 8.4%
              </span>
            </div>
            <span className="chart-period">Last 7 months</span>
          </div>
          <div
            className="chart"
            role="img"
            aria-label={`Accessibility score over seven months: ${scoreHistory.map((item) => `${item.label} ${item.score}`).join(", ")}`}
          >
            <div className="chart-gridlines">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
            </div>
            <div className="chart-bars">
              {scoreHistory.map((point) => (
                <div className="chart-column" key={point.label}>
                  <span
                    className="chart-bar"
                    style={{ height: `${point.score}%` }}
                  />
                  <small>{point.label}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-footnote">
            <span className="legend-dot" /> Average accessibility score{" "}
            <span className="chart-target">Target: 90%</span>
          </div>
        </article>
        <article className="panel insight-panel">
          <div className="panel-heading">
            <div>
              <span className="insight-icon">
                <ShieldCheck size={17} />
              </span>
              <h2>AI insight</h2>
            </div>
            <span className="beta-tag">BETA</span>
          </div>
          <p className="insight-lead">You’re making great progress.</p>
          <p className="insight-copy">
            Your average accessibility score improved by{" "}
            <strong>8 points</strong> this month. Color contrast is still the
            most common opportunity across your sites.
          </p>
          <div className="insight-divider" />
          <div className="insight-next">
            <span className="insight-check">
              <CircleAlert size={15} />
            </span>
            <span>
              <strong>Focus area</strong>
              <small>Review 8 color contrast findings</small>
            </span>
          </div>
          <button
            className="text-button"
            onClick={() => onNavigate("#/issues")}
          >
            Explore recommendations <ArrowRight size={15} />
          </button>
        </article>
      </section>
      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent scans</h2>
            <p>Your latest website accessibility checks</p>
          </div>
          <button
            className="text-button"
            onClick={() => onNavigate("#/history")}
          >
            View all scans <ArrowRight size={15} />
          </button>
        </div>
        <RecentScans scans={filteredScans} onOpen={onOpenScan} compact />
      </section>
    </div>
  );
}
