import { ArrowLeft, ArrowRight, Globe2, Info, ScanLine, ShieldCheck, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface NewScanProps { onBack: () => void; onSubmit: (url: string) => void; }

export default function NewScan({ onBack, onSubmit }: NewScanProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let normalized = url.trim();
    if (!normalized) { setError('Enter a website URL to continue.'); return; }
    if (!/^https?:\/\//i.test(normalized)) normalized = `https://${normalized}`;
    try { const parsed = new URL(normalized); if (!parsed.hostname.includes('.')) throw new Error(); onSubmit(parsed.toString().replace(/\/$/, '')); }
    catch { setError('Enter a valid website address, such as example.com.'); }
  };
  return <div className="page-content narrow-page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Back to overview</button>
    <div className="page-heading"><p className="eyebrow">ACCESSIBILITY SCAN</p><h1>Scan a website</h1><p className="page-subtitle">Find accessibility opportunities and get clear, actionable guidance.</p></div>
    <form className="panel scan-form-panel" onSubmit={submit} noValidate>
      <div className="form-icon"><Globe2 size={22} /></div><h2>Where should we take a look?</h2><p>Enter the public URL of the website you want to check.</p>
      <label className="field-label" htmlFor="scan-url">Website URL</label>
      <div className={`url-field ${error ? 'field-error' : ''}`}><Globe2 size={17} aria-hidden="true"/><input id="scan-url" type="text" inputMode="url" autoComplete="url" placeholder="https://example.com" value={url} onChange={(event) => { setUrl(event.target.value); setError(''); }} aria-invalid={Boolean(error)} aria-describedby={error ? 'url-error' : 'url-hint'} /></div>
      {error ? <p className="field-message error-message" id="url-error" role="alert">{error}</p> : <p className="field-message" id="url-hint">We’ll scan the page you provide. No account credentials are needed.</p>}
      <button className="button button-primary scan-submit" type="submit"><ScanLine size={17} /> Run accessibility scan <ArrowRight size={16} /></button>
      <div className="privacy-note"><ShieldCheck size={16} /><span>Your scan runs in demo mode. Results are sample data and are not sent to a server.</span></div>
    </form>
    <section className="scan-explainer"><h2>What’s included</h2><div className="explainer-grid"><article><span><ScanLine size={17} /></span><strong>Automated checks</strong><p>Review common accessibility rules and page structure.</p></article><article><span><Sparkles size={17} /></span><strong>Clear explanations</strong><p>Understand why an issue matters and who it affects.</p></article><article><span><Info size={17} /></span><strong>Practical guidance</strong><p>See recommended next steps for each finding.</p></article></div></section>
  </div>;
}
