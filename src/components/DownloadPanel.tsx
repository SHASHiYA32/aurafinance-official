'use client';

import { useState, type CSSProperties, type RefObject } from 'react';
import { AndroidMark, AppleMark, Icon, Logo } from './Icon';
import { releases, type Build } from '@/data/releases';
import { IosGuide } from './IosGuide';

const step = (i: number) => ({ '--i': i }) as CSSProperties;

function PlatformCard({ platform, build, onGuide }: { platform: 'android' | 'ios'; build: Build; onGuide?: () => void }) {
  const isAndroid = platform === 'android';
  return (
    <div className="platform">
      <div className="platform-head">
        <span className={`platform-icon ${platform}`}>{isAndroid ? <AndroidMark size={26} /> : <AppleMark size={26} />}</span>
        <div>
          <h4>{isAndroid ? 'Android' : 'iPhone and iPad'}</h4>
          <p>{build.meta}</p>
        </div>
      </div>
      {build.url ? (
        <a className="btn btn-primary btn-block" href={build.url} {...(isAndroid ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}>
          <Icon name={isAndroid ? 'download' : 'external'} size={18} />
          {build.label}
        </a>
      ) : (
        <button className="btn btn-disabled btn-block" disabled>
          {build.label === 'Not available' ? build.label : 'Coming soon'}
        </button>
      )}
      {build.note ? <p className="platform-note">{build.note}</p> : null}
      {!isAndroid && build.url ? (
        <div className="platform-guide">
          <h5>Add it to your Home Screen</h5>
          <IosGuide compact />
          <a href="#guide" className="guide-link" onClick={(e) => { e.preventDefault(); onGuide?.(); }}>
            See the full guide
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function DownloadPanel({ open, onClose, closeRef }: { open: boolean; onClose: () => void; closeRef: RefObject<HTMLButtonElement | null> }) {
  const [selected, setSelected] = useState(0);
  const rel = releases[selected];
  const goGuide = () => {
    onClose();
    setTimeout(() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' }), 500);
  };

  return (
    <aside id="download-panel" className="drawer" aria-label="Download AuraFinance" aria-hidden={!open} inert={!open}>
      <div className="drawer-inner">
        <header className="drawer-head d-item" style={step(0)}>
          <div className="drawer-title">
            <Logo size={44} />
            <div>
              <h2>Download</h2>
              <p>AuraFinance for your phone</p>
            </div>
          </div>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close download panel">
            <Icon name="x" size={20} />
          </button>
        </header>

        <section className="d-item" style={step(1)} aria-labelledby="versions-title">
          <h3 id="versions-title" className="label">
            Version
          </h3>
          <ul className="versions" role="radiogroup" aria-label="App version">
            {releases.map((r, i) => (
              <li key={r.version}>
                <button role="radio" aria-checked={i === selected} className={`version ${i === selected ? 'is-on' : ''}`} onClick={() => setSelected(i)}>
                  <span className="radio" aria-hidden="true" />
                  <span className="v-name">v{r.version}</span>
                  {i === 0 ? <span className="tag">Latest</span> : null}
                  <span className="v-date">{r.date}</span>
                </button>
              </li>
            ))}
          </ul>
          {releases.length > 1 ? <p className="hint">Pick an earlier version to get its files.</p> : null}
        </section>

        <section className="d-item notes" style={step(2)} key={rel.version} aria-live="polite">
          <h3 className="label">What is in v{rel.version}</h3>
          <ul>
            {rel.notes.map((n) => (
              <li key={n}>
                <Icon name="check" size={14} />
                {n}
              </li>
            ))}
          </ul>
        </section>

        <section className="d-item" style={step(3)}>
          <h3 className="label">Choose your phone</h3>
          <div className="platforms">
            <PlatformCard platform="android" build={rel.android} />
            <PlatformCard platform="ios" build={rel.ios} onGuide={goGuide} />
          </div>
        </section>

        <p className="drawer-foot d-item" style={step(4)}>
          Free to download. Your data stays on your phone and is encrypted. Cloud backup is optional with Pro.
        </p>
      </div>
    </aside>
  );
}
