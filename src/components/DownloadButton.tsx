'use client';

import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { useDownload } from './Shell';

export function DownloadButton({ children = 'Download', variant = 'primary' }: { children?: ReactNode; variant?: 'primary' | 'ghost' | 'light' }) {
  const { openPanel } = useDownload();
  return (
    <button className={`btn btn-${variant}`} onClick={openPanel} aria-controls="download-panel">
      <Icon name="download" size={18} />
      {children}
    </button>
  );
}
