'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DownloadPanel } from './DownloadPanel';
import { Nav } from './Nav';

interface DownloadCtx {
  open: boolean;
  openPanel: () => void;
  closePanel: () => void;
  toggle: () => void;
}

const Ctx = createContext<DownloadCtx>({ open: false, openPanel: () => {}, closePanel: () => {}, toggle: () => {} });
export const useDownload = () => useContext(Ctx);

/**
 * The page and the download panel live side by side. Opening the panel pushes the whole page back and to the left
 * (like the app's menu) and reveals the panel behind it on the right.
 */
export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const openPanel = useCallback(() => {
    trigger.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);
  const closePanel = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => (open ? closePanel() : openPanel()), [open, openPanel, closePanel]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    if (window.location.hash === '#download') setOpen(true);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => closeRef.current?.focus(), 350);
      return () => clearTimeout(t);
    }
    trigger.current?.focus?.();
  }, [open]);

  const value = useMemo(() => ({ open, openPanel, closePanel, toggle }), [open, openPanel, closePanel, toggle]);

  return (
    <Ctx.Provider value={value}>
      <div className="stage" data-open={open}>
        <DownloadPanel open={open} onClose={closePanel} closeRef={closeRef} />
        <div className="page" data-open={open} inert={open}>
          <Nav />
          {children}
        </div>
        {open ? <button className="page-hit" onClick={closePanel} aria-label="Close download panel" /> : null}
      </div>
    </Ctx.Provider>
  );
}
