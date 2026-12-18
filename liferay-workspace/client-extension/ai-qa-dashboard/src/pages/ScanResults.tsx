import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  Copy,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { useState, type CSSProperties } from "react";
import SeverityBadge from "../components/common/SeverityBadge";
import type { ScanRecord } from "../types";

interface ScanResultsProps {
  scan: ScanRecord;
  onBack: () => void;
  onNewScan: () => void;
}

export default function ScanResults({
  scan,
  onBack,
  onNewScan,
}: ScanResultsProps) {
  const [copied, setCopied] = useState(false);
  const issueCount = scan.issues.reduce(
    (sum, issue) => sum + issue.occurrences,
    0,
  );
  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(scan.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="page-content">
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> Back to scan history
      </button>
      <div className="page-heading result-heading">
        <div>
          <p className="eyebrow">
            SCAN REPORT ·{" "}
            {new Date(scan.date).toLocaleString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
          <h1>Scan results</h1>
          <p className="page-subtitle result-url">
            <span className="site-avatar tiny-avatar">
              {scan.domain.slice(0, 1).toUpperCase()}
            </span>
            <a href={scan.url} target="_blank" rel="noreferrer">
              {scan.url}
              <ExternalLink size={13} />
            </a>
            <button
              className="copy-button"
              onClick={copyUrl}
              aria-label="Copy website URL"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
            {copied && (
              <span className="copy-status" role="status">
                Copied
              </span>
            )}
          </p>
        </div>
        <button className="button button-primary" onClick={onNewScan}>
          <span aria-hidden="true">＋</span> New scan
        </button>
      </div>
      <section className="result-overview">
        <article className="panel score-result">
          <div
            className="score-ring"
            style={{ "--score": `${scan.score}%` } as CSSProperties}
          >
            <span>
              <strong>{scan.score}</strong>
              <small>of 100</small>
            </span>
          </div>
          <div>
            <span className="eyebrow">ACCESSIBILITY SCORE</span>
            <h2>
              {scan.score >= 90
                ? "Looking great"
                : scan.score >= 80
                  ? "Good progress"
                  : "Room to improve"}
            </h2>
            <p>Based on the automated checks in this demo scan.</p>
          </div>
        </article>
        <article className="panel result-count">
          <span className="result-count-icon">
            <CircleAlert size={19} />
          </span>
          <div>
            <span className="eyebrow">FINDINGS</span>
            <strong>{issueCount}</strong>
            <p>Across {scan.issues.length} issue types</p>
          </div>
        </article>
        <article className="panel result-count">
          <span className="result-count-icon result-check">
            <Check size={19} />
          </span>
          <div>
            <span className="eyebrow">SCAN STATUS</span>
            <strong className="status-complete">Complete</strong>
            <p>Finished just now · Demo data</p>
          </div>
        </article>
      </section>
      <section className="panel recommendation-panel">
        <div className="ai-recommendation-head">
          <span>
            <Sparkles size={18} />
          </span>
          <div>
            <h2>Your AI accessibility brief</h2>
            <p>A helpful starting point based on the findings below</p>
          </div>
          <span className="beta-tag">AI INSIGHT</span>
        </div>
        <p className="ai-brief">
          This page has <strong>{issueCount} detected occurrences</strong>.
          Start by addressing critical issues such as images without alternative
          text and buttons without accessible names. Then review color contrast
          and link wording to make the experience clearer for more visitors.
        </p>
        <p className="ai-disclaimer">
          Example guidance for the frontend prototype. Always review suggested
          changes with your team.
        </p>
      </section>
      <section className="panel result-issues">
        <div className="panel-heading">
          <div>
            <h2>
              Detected issues{" "}
              <span className="count-tag">{scan.issues.length}</span>
            </h2>
            <p>Review each finding and its suggested next step.</p>
          </div>
          <button className="text-button" onClick={onBack}>
            View all scans <ArrowRight size={15} />
          </button>
        </div>
        <div className="result-issue-list">
          {scan.issues.map((issue) => (
            <article className="result-issue" key={issue.id}>
              <div className="result-issue-top">
                <div>
                  <SeverityBadge severity={issue.severity} />
                  <span className="occurrence-label">
                    {issue.occurrences} occurrence
                    {issue.occurrences === 1 ? "" : "s"}
                  </span>
                </div>
                <code>{issue.rule}</code>
              </div>
              <h3>{issue.title}</h3>
              <p>{issue.description}</p>
              <div className="selector-line">
                <span>Affected element</span>
                <code>{issue.selector}</code>
              </div>
              <div className="fix-line">
                <span className="fix-check">
                  <Check size={14} />
                </span>
                <p>
                  <strong>Recommended fix</strong>
                  {issue.recommendation}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
