export type Severity = 'Critical' | 'Serious' | 'Moderate' | 'Minor';
export type ScanStatus = 'Completed' | 'In progress' | 'Failed';
export type PageName = 'overview' | 'new-scan' | 'issues' | 'history' | 'settings' | 'results';

export interface ScanIssue {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  rule: string;
  occurrences: number;
  selector: string;
  recommendation: string;
}

export interface ScanRecord {
  id: string;
  url: string;
  domain: string;
  date: string;
  score: number;
  status: ScanStatus;
  issues: ScanIssue[];
}
