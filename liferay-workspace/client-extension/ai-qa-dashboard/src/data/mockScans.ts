import type { ScanIssue, ScanRecord } from '../types';

const issue = (item: ScanIssue): ScanIssue => item;

export const sampleIssues: ScanIssue[] = [
  issue({
    id: 'color-contrast', title: 'Insufficient color contrast',
    description: 'Some text does not meet the minimum contrast ratio against its background.',
    severity: 'Serious', rule: 'color-contrast', occurrences: 8,
    selector: '.hero__subtitle',
    recommendation: 'Adjust the foreground or background color to reach a contrast ratio of at least 4.5:1 for normal text.',
  }),
  issue({
    id: 'image-alt', title: 'Image missing alternative text',
    description: 'An informative image has no text alternative for people using assistive technology.',
    severity: 'Critical', rule: 'image-alt', occurrences: 2,
    selector: 'img.product-preview',
    recommendation: 'Add concise alt text that describes the image’s purpose. Use empty alt text only when an image is decorative.',
  }),
  issue({
    id: 'button-name', title: 'Button has no accessible name',
    description: 'A button cannot be identified by its visible text or an accessible label.',
    severity: 'Critical', rule: 'button-name', occurrences: 1,
    selector: 'button.icon-button',
    recommendation: 'Give the button visible text or an aria-label that clearly describes its action.',
  }),
  issue({
    id: 'link-name', title: 'Link text is not descriptive',
    description: 'The link text does not explain where the link will take the user.',
    severity: 'Moderate', rule: 'link-name', occurrences: 4,
    selector: 'a.learn-more',
    recommendation: 'Replace generic link text with a short phrase that describes the destination or action.',
  }),
  issue({
    id: 'heading-order', title: 'Heading levels skip',
    description: 'Heading levels are skipped, which can make the page structure harder to navigate.',
    severity: 'Minor', rule: 'heading-order', occurrences: 3,
    selector: 'h4.section-title',
    recommendation: 'Use heading levels in order to reflect the page outline. Do not choose a level only for its visual size.',
  }),
];

export const initialScans: ScanRecord[] = [
  { id: 'scan-1001', url: 'https://acme.com', domain: 'acme.com', date: '2026-12-14T09:30:00', score: 92, status: 'Completed', issues: [sampleIssues[0], sampleIssues[1], sampleIssues[3]] },
  { id: 'scan-1002', url: 'https://shopify.com', domain: 'shopify.com', date: '2026-12-13T15:10:00', score: 84, status: 'Completed', issues: [sampleIssues[2], sampleIssues[0], sampleIssues[4]] },
  { id: 'scan-1003', url: 'https://notion.so', domain: 'notion.so', date: '2026-12-12T11:45:00', score: 76, status: 'Completed', issues: [sampleIssues[1], sampleIssues[2], sampleIssues[3], sampleIssues[4]] },
  { id: 'scan-1004', url: 'https://linear.app', domain: 'linear.app', date: '2026-12-11T14:20:00', score: 98, status: 'Completed', issues: [sampleIssues[4]] },
  { id: 'scan-1005', url: 'https://figma.com', domain: 'figma.com', date: '2026-12-10T10:05:00', score: 88, status: 'Completed', issues: [sampleIssues[0], sampleIssues[3]] },
];

export const scoreHistory = [
  { label: 'Jun', score: 68 }, { label: 'Jul', score: 72 }, { label: 'Aug', score: 70 },
  { label: 'Sep', score: 79 }, { label: 'Oct', score: 76 }, { label: 'Nov', score: 86 },
  { label: 'Dec', score: 92 },
];
