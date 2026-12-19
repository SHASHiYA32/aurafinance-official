'use client';

import { Icon, Logo } from './Icon';
import { useDownload } from './Shell';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#guide', label: 'iPhone guide' },
  { href: '#privacy', label: 'Privacy' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export function Nav() {
  const { open, toggle } = useDownload();
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="AuraFinance home">
          <Logo size={34} />
          <span>AuraFinance</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#guide" className="btn btn-ghost btn-sm nav-guide">
          <Icon name="book" size={16} />
          Guide
        </a>
        <button className="btn btn-primary btn-sm" onClick={toggle} aria-expanded={open} aria-controls="download-panel">
          <Icon name="download" size={16} />
          Download
        </button>
      </div>
    </header>
  );
}
