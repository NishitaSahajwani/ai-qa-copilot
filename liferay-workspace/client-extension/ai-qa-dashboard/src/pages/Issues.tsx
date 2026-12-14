import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import SeverityBadge from "../components/common/SeverityBadge";
import type { ScanIssue, ScanRecord, Severity } from "../types";

interface IssueRow extends ScanIssue {
  domain: string;
  scanId: string;
}
interface IssuesProps {
  scans: ScanRecord[];
  search: string;
  onOpenScan: (id: string) => void;
}

export default function Issues({ scans, search, onOpenScan }: IssuesProps) {
  const [severityFilter, setSeverityFilter] = useState("All severities");
  const [localSearch, setLocalSearch] = useState("");
  const allIssues: IssueRow[] = useMemo(
    () =>
      scans.flatMap((scan) =>
        scan.issues.map((issue) => ({
          ...issue,
          domain: scan.domain,
          scanId: scan.id,
        })),
      ),
    [scans],
  );
  const visible = useMemo(() => {
    const query = `${search} ${localSearch}`.trim().toLowerCase();
    return allIssues.filter(
      (issue) =>
        (severityFilter === "All severities" ||
          issue.severity === severityFilter) &&
        (!query ||
          `${issue.title} ${issue.rule} ${issue.domain}`
            .toLowerCase()
            .includes(query)),
    );
  }, [allIssues, localSearch, search, severityFilter]);
  const critical = allIssues.filter(
    (issue) => issue.severity === "Critical",
  ).length;
  const serious = allIssues.filter(
    (issue) => issue.severity === "Serious",
  ).length;
  return (
    <div className="page-content">
      <div className="page-heading">
        <p className="eyebrow">ACCESSIBILITY FINDINGS</p>
        <h1>Issues</h1>
        <p className="page-subtitle">
          Review and prioritize findings across your scanned websites.
        </p>
      </div>
      <div className="issue-summary">
        <article>
          <span className="severity-dot dot-critical" />
          <span>
            <strong>{critical}</strong>
            <small>Critical</small>
          </span>
        </article>
        <article>
          <span className="severity-dot dot-serious" />
          <span>
            <strong>{serious}</strong>
            <small>Serious</small>
          </span>
        </article>
        <article>
          <span className="severity-dot dot-moderate" />
          <span>
            <strong>{allIssues.length - critical - serious}</strong>
            <small>Moderate &amp; minor</small>
          </span>
        </article>
        <article>
          <CircleAlert size={18} />
          <span>
            <strong>{allIssues.length}</strong>
            <small>Total findings</small>
          </span>
        </article>
      </div>
      <section className="panel issues-panel">
        <div className="panel-heading issues-title">
          <div>
            <h2>
              All findings <span className="count-tag">{visible.length}</span>
            </h2>
            <p>Grouped by the affected website and accessibility rule.</p>
          </div>
        </div>
        <div className="filter-bar">
          <label className="table-search">
            <Search size={16} />
            <span className="sr-only">Search issues</span>
            <input
              placeholder="Search issues..."
              value={localSearch}
              onChange={(event) => setLocalSearch(event.target.value)}
            />
          </label>
          <label className="select-wrap">
            <SlidersHorizontal size={15} />
            <span className="sr-only">Filter by severity</span>
            <select
              value={severityFilter}
              onChange={(event) => setSeverityFilter(event.target.value)}
            >
              <option>All severities</option>
              {(["Critical", "Serious", "Moderate", "Minor"] as Severity[]).map(
                (severity) => (
                  <option key={severity}>{severity}</option>
                ),
              )}
            </select>
            <ChevronDown size={14} />
          </label>
        </div>
        <div className="table-wrap">
          <table className="data-table issue-table">
            <caption className="sr-only">Accessibility issues</caption>
            <thead>
              <tr>
                <th scope="col">Issue</th>
                <th scope="col">Severity</th>
                <th scope="col">Website</th>
                <th scope="col">Occurrences</th>
                <th scope="col">Rule</th>
                <th scope="col">
                  <span className="sr-only">View scan</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item, index) => (
                <tr key={`${item.scanId}-${item.id}-${index}`}>
                  <td>
                    <span className="issue-title-cell">
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>
                  </td>
                  <td>
                    <SeverityBadge severity={item.severity} />
                  </td>
                  <td>
                    <span className="domain-cell">
                      <span className="site-avatar tiny-avatar">
                        {item.domain.slice(0, 1).toUpperCase()}
                      </span>
                      {item.domain}
                    </span>
                  </td>
                  <td>{item.occurrences}</td>
                  <td>
                    <code>{item.rule}</code>
                  </td>
                  <td>
                    <button
                      className="icon-link"
                      aria-label={`View ${item.domain} scan`}
                      onClick={() => onOpenScan(item.scanId)}
                    >
                      <ArrowUpRight size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="empty-cell">
                    <CheckCircle2 size={18} />
                    No issues match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          Showing {visible.length} of {allIssues.length} findings{" "}
          <span>Demo data · findings are illustrative</span>
        </div>
      </section>
      <p className="prototype-note">
        <strong>Prototype note:</strong> Issue status controls are visual
        filters for this mockup; no findings are persisted or updated.
      </p>
    </div>
  );
}
